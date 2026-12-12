FROM python:3.11-slim@sha256:7032841967d07aa3353905945dc186901c89b6b319c61425f4439f677a4a8a34

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY requirements-build.lock requirements-runtime.lock ./
# Build tooling is locked too: srt is distributed only as source.
RUN pip install --no-cache-dir --only-binary=:all: --require-hashes -r requirements-build.lock && \
    pip install --no-cache-dir --no-build-isolation --only-binary=:all: --no-binary=srt --require-hashes -r requirements-runtime.lock

COPY server.py ./

ENV VOSK_PORT=9090
ENV VOSK_WS_PORT=9091
ENV VOSK_MODEL_PATH=/app/models/vosk-model-small-en-us-0.15
ENV VOSK_SAMPLE_RATE=16000

EXPOSE 9090 9091

CMD ["python", "server.py"]
