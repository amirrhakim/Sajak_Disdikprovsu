/**
 * Cloudflare Worker Entrypoint (Static Assets + Edge Proxy /api) untuk SAJAK
 * - Melayani /api sebagai proxy aman menuju Google Apps Script (env.GAS_API_URL)
 * - Melayani seluruh berkas statis SAJAK (dist/index.html) melalui binding env.ASSETS
 */

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

async function handleApiRequest(request, env) {
  if (request.method === 'GET') {
    return jsonResponse({
      status: 'ok',
      service: 'SAJAK Cloudflare Worker Edge Proxy',
      configured: Boolean(env && env.GAS_API_URL)
    }, 200);
  }

  if (request.method !== 'POST') {
    return jsonResponse({
      status: 'error',
      message: 'Metode tidak diizinkan. Gunakan POST.'
    }, 405);
  }

  try {
    const gasUrl = env && env.GAS_API_URL ? String(env.GAS_API_URL).trim() : '';
    if (!gasUrl || !/^https:\/\/script\.google\.com\/macros\/s\//i.test(gasUrl)) {
      return jsonResponse({
        status: 'error',
        message: 'Konfigurasi server belum lengkap: GAS_API_URL belum diatur pada Variables & Secrets Cloudflare Worker.'
      }, 500);
    }

    const rawBody = await request.text();
    if (!rawBody) {
      return jsonResponse({ status: 'error', message: 'Payload request API kosong.' }, 400);
    }

    let parsedBody;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch (err) {
      return jsonResponse({ status: 'error', message: 'Format payload JSON tidak valid.' }, 400);
    }

    if (!parsedBody || typeof parsedBody.methodName !== 'string' || !parsedBody.methodName.trim()) {
      return jsonResponse({ status: 'error', message: 'Nama fungsi API (methodName) wajib disertakan.' }, 400);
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
      return jsonResponse(jsonCheck, upstreamResp.ok ? 200 : upstreamResp.status);
    } catch (parseErr) {
      return jsonResponse({
        status: 'error',
        message: 'Respons Google Apps Script bukan JSON (HTTP ' + upstreamResp.status + '). Pastikan Web App GAS sudah di-deploy dengan "Execute as: Me" dan "Who has access: Anyone".'
      }, 502);
    }
  } catch (err) {
    return jsonResponse({
      status: 'error',
      message: 'Gagal meneruskan permintaan ke Google Apps Script: ' + (err && err.message ? err.message : String(err))
    }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname === '/api/') {
      return handleApiRequest(request, env);
    }
    if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }
    return new Response('Static assets binding (ASSETS) tidak tersedia.', { status: 500 });
  }
};
