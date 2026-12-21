// Langkah 1 login Decap CMS: arahkan popup ke halaman otorisasi GitHub.
// Butuh variabel GITHUB_CLIENT_ID di Cloudflare Pages (Production).

export async function onRequest(context) {
  const { request, env } = context;

  if (!env.GITHUB_CLIENT_ID) {
    return new Response("GITHUB_CLIENT_ID belum diatur di Cloudflare Pages.", {
      status: 500,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const state = crypto.randomUUID();
  const redirectUri = new URL("/api/callback", request.url).toString();

  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    // Repo ini publik, jadi public_repo cukup. Ganti ke "repo" bila repo dijadikan privat.
    scope: "public_repo",
    redirect_uri: redirectUri,
    state,
  });

  return new Response(null, {
    status: 302,
    headers: {
      Location: `https://github.com/login/oauth/authorize?${params}`,
      "Set-Cookie": `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=600`,
      "Cache-Control": "no-store",
    },
  });
}
