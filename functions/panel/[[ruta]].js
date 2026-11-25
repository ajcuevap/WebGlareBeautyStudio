// glarebeautystudio.com/panel → el panel vive en el servidor de Render (PANEL_ORIGEN, en Cloudflare Pages > Variables).
// Se redirige en vez de hacer de intermediario: Render bloquea con un desafío de Cloudflare las peticiones
// que llegan desde Workers, y el navegador de la persona sí puede entrar directo.
export function onRequest({ request, env }) {
  if (!env.PANEL_ORIGEN) return new Response('Falta configurar PANEL_ORIGEN', { status: 500 });
  const url = new URL(request.url);
  return Response.redirect(`${env.PANEL_ORIGEN}${url.pathname}${url.search}`, 302);
}
