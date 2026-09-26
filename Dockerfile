FROM python:3.13-alpine@sha256:7415fbc3c9e4979cc717d92377ab2bc7b2b4a2af1ac03cc52b5f3f88efedaf3a

RUN addgroup -S -g 10001 tokenvolt \
    && adduser -S -D -H -u 10001 -G tokenvolt tokenvolt \
    && mkdir -p /app /var/lib/tokenvolt \
    && chown -R tokenvolt:tokenvolt /app /var/lib/tokenvolt

WORKDIR /app
COPY --chown=tokenvolt:tokenvolt . .

USER 10001:10001
EXPOSE 4192
VOLUME ["/var/lib/tokenvolt"]

HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD ["python3", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:4192/api/health', timeout=2).read()"]

ENTRYPOINT ["python3", "deploy/tokenvolt_server.py"]
CMD ["--root", ".", "--host", "0.0.0.0", "--port", "4192", "--database", "/var/lib/tokenvolt/leads.sqlite3"]
