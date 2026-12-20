export async function onRequest(context) {
  const { env } = context;
  const client_id = env.GITHUB_CLIENT_ID;
  const redirect_uri = new URL(context.request.url).origin + "/api/callback";
  const githubAuthUrl = `https://github.com{client_id}&scope=repo,user&redirect_uri=${redirect_uri}`;
  
  return Response.redirect(githubAuthUrl, 302);
}
