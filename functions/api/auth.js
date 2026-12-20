
export async function onRequest(context) {
  const { request, env } = context;

  const state = crypto.randomUUID();

  const redirectUri = new URL(
    "/api/callback",
    request.url
  ).toString();

  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    scope: "repo,user",
    redirect_uri: redirectUri,
    state,
  });

  const githubAuthUrl =
    `https://github.com/login/oauth/authorize?${params}`;

  return new Response(null, {
    status: 302,
    headers: {
      Location: githubAuthUrl,
      "Set-Cookie":
        `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=600`,
      "Cache-Control": "no-store",
    },
  });
}
