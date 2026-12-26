FROM oven/bun:1-alpine
WORKDIR /app
COPY server.ts post-deploy.ts job.ts ./
EXPOSE 8080
CMD ["bun", "/app/server.ts"]
