const VERSION = "0.2.0";

const server = Bun.serve({
  port: 8080,
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/health") {
      return new Response("ok", { status: 200 });
    }
    if (url.pathname === "/") {
      return Response.json({ app: "demo-jobs", version: VERSION });
    }
    return new Response("Not Found", { status: 404 });
  },
});

console.log(`demo-jobs listening on :${server.port} (version=${VERSION})`);
