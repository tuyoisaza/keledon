import { Injectable } from '@nestjs/common';
import { EventEmitter } from 'events';
import { Readable } from 'stream';
import { INCOMPATIBLE_OPENAI_SPEECH_MODEL, isOpenAiRealtimeModel, resolveOpenAiSpeechModel } from './openai-speech-readiness';

function toAudioBuffer(chunk: unknown): Buffer {
  if (typeof chunk === 'string') return Buffer.from(chunk);
  if (chunk instanceof Uint8Array) return Buffer.from(chunk);
  throw new TypeError('Unexpected audio stream chunk');
}

export interface TTSResult {
  audioData?: Buffer;
  duration?: number;
  error?: string;
}

@Injectable()
export class TTSService {
  private eventEmitter = new EventEmitter();
  private currentStream: Readable | null = null;
  private voiceId = process.env.ELEVENLABS_VOICE_ID || 'pFZP5JQG7iQjIQuC4Bku';

  constructor() {
    console.log('[TTS] TTSService initialized with voice:', this.voiceId);
  }

  async speak(
    text: string,
    options: { interruptible?: boolean } = {},
  ): Promise<TTSResult> {
    // Provider selection: explicit env > auto-detect from available keys
    const explicitProvider = process.env.TTS_PROVIDER;
    const hasElevenLabs = !!process.env.ELEVENLABS_API_KEY;
    const hasOpenAI = !!process.env.OPENAI_API_KEY;

    let provider: string;
    if (explicitProvider && explicitProvider !== 'auto') {
      provider = explicitProvider;
    } else if (hasElevenLabs) {
      provider = 'elevenlabs';
    } else if (hasOpenAI) {
      provider = 'openai';
    } else {
      provider = 'mock';
    }

    console.log(`[TTS] Speaking with ${provider} (${text.length} characters)`);

    try {
      if (provider === 'elevenlabs') {
        return await this.speakWithElevenLabs(text, options);
      } else if (provider === 'openai') {
        return await this.speakWithOpenAI(text, options);
      } else {
        console.log('[TTS] Mock TTS mode (no provider configured)');
        return { audioData: Buffer.from(''), duration: 0 };
      }
    } finally {
      this.eventEmitter.emit('speak:completed');
    }
  }

  async speakWithElevenLabs(
    text: string,
    options: { interruptible?: boolean },
  ): Promise<TTSResult> {
    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      console.log('[TTS] ElevenLabs API key not configured, using mock');
      return { error: 'ELEVENLABS_API_KEY not configured' };
    }

    try {
      const { ElevenLabsClient } = await import('elevenlabs');
      const client = new ElevenLabsClient({ apiKey });

      const audio = await client.textToSpeech.convertAsStream(this.voiceId, {
        text,
        model_id: 'eleven_turbo_v2_5',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.8,
          style: 0.0,
          use_speaker_boost: true,
        },
      });

      const chunks: Buffer[] = [];
      for await (const chunk of audio) {
        if (
          options.interruptible &&
          this.eventEmitter.listenerCount('stop') > 0
        ) {
          console.log('[TTS] Interrupted');
          break;
        }
        chunks.push(toAudioBuffer(chunk));
      }

      const audioData = Buffer.concat(chunks);
      const duration = this.estimateDuration(audioData.length);

      console.log(
        `[TTS] Generated ${audioData.length} bytes, ~${duration.toFixed(1)}s audio`,
      );

      return { audioData, duration };
    } catch {
      console.error('[TTS] ElevenLabs request failed');
      return { error: 'ElevenLabs TTS request failed' };
    }
  }

  async speakWithOpenAI(
    text: string,
    _options: { interruptible?: boolean },
  ): Promise<TTSResult> {
    void _options;
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return { error: 'OPENAI_API_KEY not configured' };
    }

    const configuredModel = resolveOpenAiSpeechModel(process.env.OPENAI_TTS_MODEL);
    if (isOpenAiRealtimeModel(configuredModel))
      return { error: INCOMPATIBLE_OPENAI_SPEECH_MODEL };

    try {
      const { OpenAI } = await import('openai');
      const openai = new OpenAI({ apiKey });

      const voice = (process.env.OPENAI_TTS_VOICE || 'nova') as
        | 'alloy'
        | 'ash'
        | 'coral'
        | 'echo'
        | 'fable'
        | 'nova'
        | 'onyx'
        | 'sage'
        | 'shimmer';
      const model = configuredModel as
        'tts-1' | 'tts-1-hd' | 'gpt-4o-mini-tts';

      const response = await openai.audio.speech.create({
        model,
        voice,
        input: text,
        response_format: 'mp3',
      });

      const arrayBuffer = await response.arrayBuffer();
      const audioData = Buffer.from(arrayBuffer);
      const duration = this.estimateDuration(audioData.length);

      console.log(
        `[TTS] OpenAI generated ${audioData.length} bytes, ~${duration.toFixed(1)}s audio (voice: ${voice})`,
      );
      return { audioData, duration };
    } catch {
      console.error('[TTS] OpenAI TTS request failed');
      return { error: 'OpenAI TTS request failed' };
    }
  }

  private estimateDuration(bytes: number): number {
    const bitrate = 128000;
    return (bytes * 8) / bitrate;
  }

  stop(): void {
    console.log('[TTS] Stop requested');
    this.eventEmitter.emit('stop');
  }

  on(event: string, listener: (...args: any[]) => void): void {
    this.eventEmitter.on(event, listener);
  }

  off(event: string, listener: (...args: any[]) => void): void {
    this.eventEmitter.off(event, listener);
  }
}
