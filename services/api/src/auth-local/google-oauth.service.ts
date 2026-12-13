import type { URL } from 'node:url';
import { Agent } from 'node:https';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';

@Injectable()
export class GoogleOAuthService {
  private oauth2Client: OAuth2Client;

  constructor(private configService: ConfigService) {
    const clientId = this.configService.get<string>('GOOGLE_CLIENT_ID');
    const clientSecret = this.configService.get<string>('GOOGLE_CLIENT_SECRET');
    const redirectUri =
      this.configService.get<string>('GOOGLE_REDIRECT_URI') ||
      'https://keledon.tuyoisaza.com/api/auth/google/callback';

    // Scope the strict group to Google's server-side OAuth calls only.
    const agent = new Agent({
      minVersion: 'TLSv1.3',
      maxVersion: 'TLSv1.3',
      ecdhCurve: 'X25519MLKEM768',
      rejectUnauthorized: true,
      maxCachedSessions: 0,
    });
    const transporterOptions = {
      redirect: 'error' as const,
      timeout: 15000,
      agent: (url: URL) => {
        // A custom Gaxios agent overrides proxy discovery. Never silently bypass it.
        const allowed =
          (url.hostname === 'oauth2.googleapis.com' && url.pathname === '/token') ||
          (url.hostname === 'www.googleapis.com' &&
            ['/oauth2/v1/certs', '/oauth2/v3/certs'].includes(url.pathname));
        if (!allowed || url.protocol !== 'https:' || url.port || url.username ||
            url.password || url.search || url.hash) {
          throw new Error('Unexpected Google OAuth destination');
        }
        // Match Gaxios 6.7.1 string rules, including uppercase variable precedence.
        // node-fetch 2 can supply a legacy parsed URL without an origin property.
        const origin = `https://${url.hostname}`;
        const bypass = (process.env.NO_PROXY ?? process.env.no_proxy ?? '')
          .split(',').some(entry => {
            const rule = entry.trim();
            if (rule.startsWith('*.') || rule.startsWith('.')) {
              const suffix = rule.startsWith('*.') ? rule.slice(1) : rule;
              return url.hostname.endsWith(suffix);
            }
            return rule === url.hostname || rule === origin || rule === url.href;
          });
        const proxy = process.env.HTTPS_PROXY || process.env.https_proxy ||
          process.env.HTTP_PROXY || process.env.http_proxy;
        if (proxy && !bypass) {
          throw new Error('Google OAuth requires a reviewed direct TLS route');
        }
        return agent;
      },
    };
    this.oauth2Client = new OAuth2Client({
      clientId, clientSecret, redirectUri, transporterOptions,
    });
  }

  getAuthUrl(state: string, nonce: string): string {
    const scopes = [
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/userinfo.profile',
      'openid',
    ];

    return this.oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
      prompt: 'consent',
      state,
      nonce,
    });
  }

  async verifyCode(
    code: string,
    expectedNonce: string,
  ): Promise<GoogleUserInfo> {
    const { tokens } = await this.oauth2Client.getToken(code);

    if (!tokens.access_token) {
      throw new Error('No access token received from Google');
    }

    // Verification uses the ID token directly. Keep credentials request-local.
    if (!tokens.id_token) throw new Error('Missing Google ID token');

    const ticket = await this.oauth2Client.verifyIdToken({
      idToken: tokens.id_token,
      audience: this.configService.get<string>('GOOGLE_CLIENT_ID'),
    });

    const payload = ticket.getPayload();

    if (
      !payload ||
      !payload.email_verified ||
      !payload.email ||
      !('nonce' in payload) ||
      payload.nonce !== expectedNonce
    ) {
      throw new Error('Invalid ID token payload');
    }

    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
    };
  }
}

export interface GoogleUserInfo {
  id: string;
  email: string;
  name?: string;
  picture?: string;
}
