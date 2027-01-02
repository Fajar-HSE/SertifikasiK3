// Langkah 2 login Decap CMS: tukar kode GitHub dengan token, lalu kirim ke jendela CMS.
// Butuh GITHUB_CLIENT_ID dan GITHUB_CLIENT_SECRET di Cloudflare Pages (Production).

const TOKEN_URL = "https://github.com/login/oauth/access_token";

// Token hanya dikirim ke jendela dari domain yang sama dengan situs ini,
// supaya situs lain yang membuka jendela login tidak bisa mengambilnya.
function popupResponse(origin, status, content) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  // JSON.stringify dua kali agar aman ditanam di dalam <script>.
  const literal = JSON.stringify(message).replace(/</g, "\\u003c");
  const allowed = JSON.stringify(origin).replace(/</g, "\\u003c");
  const html = `<!doctype html><meta charset="utf-8"><title>Masuk CMS</title>
<p>Memproses login, jendela ini akan menutup otomatis.</p>
<script>
(function () {
  var message = ${literal};
  var allowed = ${allowed};
  if (!window.opener) return;
  function receive(e) {
    if (e.origin !== allowed || e.source !== window.opener) return;
    window.removeEventListener("message", receive, false);
    window.opener.postMessage(message, allowed);
  }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", allowed);
})();
</script>`;
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html;charset=UTF-8",
      "Cache-Control": "no-store",
      // Hapus cookie state agar tidak dipakai ulang.
      "Set-Cookie": "oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api/callback; Max-Age=0",
    },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookie = request.headers.get("Cookie") || "";
  const savedState = /(?:^|;\s*)oauth_state=([^;]+)/.exec(cookie)?.[1];

  if (!code || !state || !savedState || state !== savedState) {
    return new Response("Permintaan login tidak valid atau sudah kedaluwarsa. Tutup jendela ini dan coba lagi dari /admin/.", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return popupResponse(url.origin, "error", { message: "GITHUB_CLIENT_ID atau GITHUB_CLIENT_SECRET belum diatur di Cloudflare Pages." });
  }

  let result;
  try {
    const response = await fetch(TOKEN_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        "user-agent": "sertifikasik3-decap-oauth",
      },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: new URL("/api/callback", request.url).toString(),
      }),
    });
    result = await response.json();
  } catch (err) {
    return popupResponse(url.origin, "error", { message: "Gagal menghubungi GitHub." });
  }

  if (!result.access_token) {
    return popupResponse(url.origin, "error", { message: result.error_description || result.error || "GitHub tidak mengembalikan token." });
  }

  return popupResponse(url.origin, "success", { token: result.access_token, provider: "github" });
}
