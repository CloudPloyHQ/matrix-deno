const port = Number(Deno.env.get("PORT") ?? "8000");
Deno.serve({ port, hostname: "0.0.0.0" }, (req) => {
  const path = new URL(req.url).pathname;
  if (path === "/health") return new Response("ok");
  return new Response("<h1>cloudploy-matrix-deno</h1>", { headers: { "content-type": "text/html" } });
});
