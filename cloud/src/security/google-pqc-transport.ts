import { request } from 'node:https';

/** Google API key establishment only; does not assert PQ certificate signatures.
 * No global TLS changes, redirects, pooled sessions or classical retry.
 * Peer support evidence: docs/decisions/pqc-google-transport.v1.md.
 */
export async function generateGoogleContent(
  apiKey: string | undefined,
  model: string,
  systemPrompt: string,
  prompt: string,
  maxOutputTokens: number,
  temperature: number,
) {
  if (!apiKey) throw new Error('Google AI credentials are not configured');
  const resource = model.includes('/') ? model : `models/${model}`;
  if (!/^(models|tunedModels)\/[A-Za-z0-9._-]+$/.test(resource)) {
    throw new Error('Invalid Google AI model resource');
  }
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { maxOutputTokens, temperature },
  });
  const payload = await new Promise<string>((resolve, reject) => {
    const fail = () => reject(new Error('Google AI secure request failed'));
    const req = request({
      hostname: 'generativelanguage.googleapis.com',
      port: 443,
      path: `/v1beta/${resource}:generateContent`,
      method: 'POST',
      agent: false,
      minVersion: 'TLSv1.3',
      maxVersion: 'TLSv1.3',
      ecdhCurve: 'X25519MLKEM768',
      rejectUnauthorized: true,
      signal: AbortSignal.timeout(30000),
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'x-goog-api-key': apiKey,
        'Accept-Encoding': 'identity',
      },
    }, (res) => {
      // Never forward credentials to a redirect or include provider bodies in errors.
      if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
        fail();
        res.destroy();
        return;
      }
      const chunks: Buffer[] = [];
      let bytes = 0;
      res.on('data', (chunk: Buffer) => {
        bytes += chunk.length;
        if (bytes > 4 * 1024 * 1024) {
          fail();
          res.destroy();
          req.destroy();
          return;
        }
        chunks.push(chunk);
      });
      res.on('error', fail);
      res.on('aborted', fail);
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    });
    req.on('error', fail);
    req.end(body);
  });
  let response: any;
  try { response = JSON.parse(payload); }
  catch { throw new Error('Invalid Google AI response'); }
  const candidate = response?.candidates?.[0];
  if (!candidate || response?.promptFeedback?.blockReason ||
      !['STOP', 'MAX_TOKENS'].includes(candidate.finishReason)) {
    throw new Error('Google AI did not return an allowed text response');
  }
  const parts = candidate.content?.parts;
  if (!Array.isArray(parts)) throw new Error('Invalid Google AI response');
  const text = parts.filter((part) => typeof part?.text === 'string' && !part.thought)
    .map((part) => part.text).join('');
  const count = (value: unknown) => typeof value === 'number' &&
    Number.isSafeInteger(value) && value >= 0 ? value : 0;
  return {
    text,
    finishReason: candidate.finishReason === 'MAX_TOKENS' ? 'length' as const : 'stop' as const,
    usage: {
      promptTokens: count(response.usageMetadata?.promptTokenCount),
      completionTokens: count(response.usageMetadata?.candidatesTokenCount),
      totalTokens: count(response.usageMetadata?.totalTokenCount),
    },
  };
}
