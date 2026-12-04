export async function onRequest(context) {
  const response = await context.next();

  // Jika file/halaman yang diminta tidak ditemukan (status 404), tampilkan /404.html
  if (response.status === 404) {
    const notFoundUrl = new URL("/404.html", context.request.url);
    const notFoundResponse = await context.env.ASSETS.fetch(notFoundUrl);

    return new Response(notFoundResponse.body, {
      status: 404,
      headers: notFoundResponse.headers,
    });
  }

  return response;
}
