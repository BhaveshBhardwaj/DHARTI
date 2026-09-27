FROM debian:bookworm-slim AS builder

RUN apt-get update \
    && apt-get install -y --no-install-recommends g++ make \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY . .
RUN make all

FROM python:3.12-slim

WORKDIR /app
COPY --from=builder /app /app

ENV PYTHONUNBUFFERED=1
ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "exec python scripts/dharti_api_server.py \"${PORT}\""]