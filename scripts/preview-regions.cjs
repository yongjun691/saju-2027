// Local country previews in front of "next start -H 127.0.0.1 -p 3853".
// Blocks analytics, ads and other outside requests. Binds to this computer only.
const http = require("node:http");
const upstream = Number(process.env.UPSTREAM_PORT || 3853);
const first = Number(process.env.PREVIEW_PORT || 3860);
const policy = "default-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'";
["US", "KR", "CA", "GB"].forEach((country, i) => {
  const port = first + i;
  http.createServer((request, response) => {
    if (!["GET", "HEAD"].includes(request.method) || !request.url.startsWith("/")) return response.writeHead(405).end();
    if (request.url.startsWith("/_vercel/")) return response.writeHead(204).end();
    const forward = http.request({ host: "127.0.0.1", port: upstream, path: request.url, method: request.method,
      headers: { ...request.headers, host: "127.0.0.1:" + upstream, "x-vercel-ip-country": country } }, reply => {
      const headers = { ...reply.headers, "content-security-policy": policy };
      if (headers.location) headers.location = headers.location.replace(/^https?:\/\/(127\.0\.0\.1|localhost):\d+/, "http://127.0.0.1:" + port);
      response.writeHead(reply.statusCode, headers);
      reply.pipe(response);
    });
    forward.on("error", () => response.writeHead(502).end());
    forward.end();
  }).listen(port, "127.0.0.1", () => console.log(country + " http://127.0.0.1:" + port));
});
