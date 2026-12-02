/**
 * Cloudflare Pages Function — Edge Proxy API untuk SAJAK (/api)
 * Menyembunyikan URL asli Google Apps Script (GAS_API_URL) di server Cloudflare
 * serta menghilangkan kendala CORS & redirect 302 pada browser pengguna.
 */

export async function onRequestPost(context) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  try {
    const gasUrl = context && context.env && context.env.GAS_API_URL
      ? String(context.env.GAS_API_URL).trim()
      : '';

    if (!gasUrl || !/^https:\/\/script\.google\.com\/macros\/s\//i.test(gasUrl)) {
      return new Response(
        JSON.stringify({
          status: 'error',
          message: 'Konfigurasi server belum lengkap: GAS_API_URL belum diatur pada Environment Variables Cloudflare Pages.'
        }),
        { status: 500, headers }
      );
    }

    const rawBody = await context.request.text();
    if (!rawBody) {
      return new Response(
        JSON.stringify({ status: 'error', message: 'Payload request API kosong.' }),
        { status: 400, headers }
      );
    }

    let parsedBody;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch (err) {
      return new Response(
        JSON.stringify({ status: 'error', message: 'Format payload JSON tidak valid.' }),
        { status: 400, headers }
      );
    }

    if (!parsedBody || typeof parsedBody.methodName !== 'string' || !parsedBody.methodName.trim()) {
      return new Response(
        JSON.stringify({ status: 'error', message: 'Nama fungsi API (methodName) wajib disertakan.' }),
        { status: 400, headers }
      );
    }

    const upstreamResp = await fetch(gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify({
        methodName: parsedBody.methodName,
        args: Array.isArray(parsedBody.args) ? parsedBody.args : []
      }),
      redirect: 'follow'
    });

    const upstreamText = await upstreamResp.text();
    try {
      const jsonCheck = JSON.parse(upstreamText);
      return new Response(JSON.stringify(jsonCheck), {
        status: upstreamResp.ok ? 200 : upstreamResp.status,
        headers
      });
    } catch (parseErr) {
      return new Response(
        JSON.stringify({
          status: 'error',
          message: 'Respons Google Apps Script bukan JSON (HTTP ' + upstreamResp.status + '). Pastikan Web App GAS sudah di-deploy dengan "Execute as: Me" dan "Who has access: Anyone".'
        }),
        { status: 502, headers }
      );
    }
  } catch (err) {
    return new Response(
      JSON.stringify({
        status: 'error',
        message: 'Gagal meneruskan permintaan ke Google Apps Script: ' + (err && err.message ? err.message : String(err))
      }),
      { status: 502, headers }
    );
  }
}

export async function onRequestGet() {
  return new Response(
    JSON.stringify({
      status: 'ok',
      service: 'SAJAK Cloudflare Pages Edge Proxy',
      hint: 'Gunakan metode POST dengan payload JSON { methodName, args }.'
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    }
  );
}
