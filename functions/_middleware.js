// Redirect the bare domain to the www subdomain (the canonical host).
// www.posivibes.global is canonical; posivibes.global 301s to it.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "posivibes.global") {
    url.hostname = "www.posivibes.global";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
