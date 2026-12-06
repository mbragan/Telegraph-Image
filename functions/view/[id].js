// Viewer page for embedding an image inside other apps (e.g. AFFiNE
// embed-iframe blocks). Serving the raw file in an iframe shows the
// browser's default image page, whose margins and overflow produce
// scrollbars. This wrapper renders the image full-viewport with
// object-fit: contain, no margins and no scrollbars.
export async function onRequestGet(context) {
    const id = context.params.id;
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  html, body { margin: 0; padding: 0; height: 100%; overflow: hidden; background: transparent; }
  img { display: block; width: 100%; height: 100%; object-fit: contain; }
</style>
</head>
<body><img src="/file/${id}" alt=""></body>
</html>`;
    return new Response(html, {
        headers: { "content-type": "text/html; charset=utf-8" },
    });
}
