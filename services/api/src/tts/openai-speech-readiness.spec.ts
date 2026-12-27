import {
  getOpenAiSpeechReadiness,
  isOpenAiRealtimeModel,
  resolveOpenAiSpeechModel,
} from './openai-speech-readiness';

describe('OpenAI Audio Speech configuration readiness', () => {
  it.each([undefined, '', 'tts-1', 'tts-1-hd', 'gpt-4o-mini-tts',
    'gpt-4o-mini-tts-2025-03-20', 'gpt-4o-mini-tts-2025-12-15'])(
    'reports the published retirement deadline for %s without probing',
    (model) => {
      expect(getOpenAiSpeechReadiness(model, '2027-01-05')).toMatchObject({
        status: 'retirement_announced', shutdownDate: '2027-01-06',
        providerSelection: 'not_assessed', probeCallsMade: 0,
        modelSource: model ? 'configured' : 'default',
      });
      expect(getOpenAiSpeechReadiness(model, '2027-01-06').status).toBe('retirement_date_reached');
    },
  );

  it('distinguishes Realtime configuration from Audio Speech and preserves the old default', () => {
    expect(resolveOpenAiSpeechModel(undefined)).toBe('tts-1');
    expect(resolveOpenAiSpeechModel('tts-1-hd')).toBe('tts-1-hd');
    expect(isOpenAiRealtimeModel('gpt-realtime-2.1-mini')).toBe(true);
    expect(isOpenAiRealtimeModel('gpt-4o-mini-realtime-preview')).toBe(true);
    expect(isOpenAiRealtimeModel('gpt-4o-mini-tts')).toBe(false);
    expect(getOpenAiSpeechReadiness('gpt-realtime-2.1-mini', '2026-12-26')).toMatchObject({
      status: 'incompatible_transport', shutdownDate: null, probeCallsMade: 0,
    });
  });

  it('never labels arbitrary configured identifiers healthy or exposes their contents', () => {
    const unknown = 'synthetic-private-model-config';
    expect(resolveOpenAiSpeechModel(unknown)).toBe(unknown);
    const readiness = getOpenAiSpeechReadiness(unknown);
    expect(readiness.status).toBe('unverified');
    expect(JSON.stringify(readiness)).not.toContain(unknown);
  });
});
