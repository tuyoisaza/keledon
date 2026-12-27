// OpenAI's announced API lifecycle is configuration evidence, not a live probe.
// https://developers.openai.com/api/docs/deprecations
const DEFAULT_OPENAI_SPEECH_MODEL = 'tts-1';
const OPENAI_SPEECH_RETIREMENT_DATE = '2027-01-06';
const retiringAudioSpeechModels = new Set([
  'tts-1',
  'tts-1-hd',
  'gpt-4o-mini-tts',
  'gpt-4o-mini-tts-2025-03-20',
  'gpt-4o-mini-tts-2025-12-15',
]);

export const INCOMPATIBLE_OPENAI_SPEECH_MODEL =
  'OpenAI Realtime models require the Realtime API, not Audio Speech';

export function resolveOpenAiSpeechModel(configuredModel: string | undefined): string {
  // Keep the existing default and explicit override; never select a provider or
  // alternative voice here.
  return configuredModel || DEFAULT_OPENAI_SPEECH_MODEL;
}

export function isOpenAiRealtimeModel(model: string): boolean {
  return /^gpt-(?:realtime|4o(?:-mini)?-realtime)(?:-|$)/.test(model);
}

export function getOpenAiSpeechReadiness(
  configuredModel: string | undefined,
  utcDate = new Date().toISOString().slice(0, 10),
) {
  const model = resolveOpenAiSpeechModel(configuredModel);
  const common = {
    scope: 'global_audio_speech_model_only' as const,
    modelSource: configuredModel ? 'configured' as const : 'default' as const,
    providerSelection: 'not_assessed' as const,
    probeCallsMade: 0,
  };

  if (isOpenAiRealtimeModel(model)) {
    return { ...common, status: 'incompatible_transport' as const, shutdownDate: null };
  }

  if (retiringAudioSpeechModels.has(model)) {
    return {
      ...common,
      status: utcDate < OPENAI_SPEECH_RETIREMENT_DATE
        ? 'retirement_announced' as const
        : 'retirement_date_reached' as const,
      shutdownDate: OPENAI_SPEECH_RETIREMENT_DATE,
    };
  }

  // Never assume unlisted models are available or echo arbitrary env strings.
  return { ...common, status: 'unverified' as const, shutdownDate: null };
}
