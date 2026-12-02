/**
 * Cloudflare Pages Function — Edge Proxy API v2 untuk SAJAK (/api)
 * Menangani redirect 302 Google Apps Script secara eksplisit (POST -> GET bersih)
 * serta menyembunyikan URL asli Google Apps Script (GAS_API_URL) di server Cloudflare.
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

async function fetchGasWithManualRedirect(gasUrl, bodyStr) {
  let currentUrl = gasUrl;
  let resp = await fetch(currentUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: bodyStr,
    redirect: 'manual'
  });

  for (let hop = 0; hop < 5; hop++) {
    const st = resp.status;
    if (st !== 301 && st !== 302 && st !== 303 && st !== 307 && st !== 308) {
      break;
    }
    const loc = resp.headers.get('Location') || resp.headers.get('location');
    if (!loc) break;
    currentUrl = new URL(loc, currentUrl).toString();
    if (st === 307 || st === 308) {
      resp = await fetch(currentUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: bodyStr,
        redirect: 'manual'
      });
    } else {
      resp = await fetch(currentUrl, {
        method: 'GET',
        headers: { 'Accept': 'application/json, text/plain, */*' },
        redirect: 'manual'
      });
    }
  }
  return resp;
}

function diagnoseNonJsonGasResponse(status, text) {
  const sample = String(text || '');
  if (/accounts\.google\.com|ServiceLogin/i.test(sample)) {
    return 'Akses Web App Google Apps Script masih terkunci login Google. Buka Apps Script Editor -> Deploy -> Manage deployments -> Edit -> ubah "Who has access" menjadi "Anyone" -> pilih "New version" -> Deploy.';
  }
  if (/Script function not found:\s*doPost/i.test(sample)) {
    return 'Fungsi doPost belum aktif pada URL Web App GAS. Buka Apps Script Editor -> pastikan code.gs terbaru sudah disimpan -> Deploy -> Manage deployments -> Edit -> pilih Version: "New version" -> Deploy.';
  }
  return 'Respons Google Apps Script bukan JSON (HTTP ' + status + '). Pastikan Web App GAS sudah di-deploy ke "New version" dengan "Execute as: Me" dan "Who has access: Anyone".';
}

export async function onRequestPost(context) {
  try {
    const gasUrl = context && context.env && context.env.GAS_API_URL
      ? String(context.env.GAS_API_URL).trim()
      : '';

    if (!gasUrl || !/^https:\/\/script\.google\.com\/macros\/s\//i.test(gasUrl)) {
      return jsonResponse({
        status: 'error',
        message: 'Konfigurasi server belum lengkap: GAS_API_URL belum diatur pada Environment Variables Cloudflare Pages.'
      }, 500);
    }

    const rawBody = await context.request.text();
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

    const bodyStr = JSON.stringify({
      methodName: parsedBody.methodName,
      args: Array.isArray(parsedBody.args) ? parsedBody.args : []
    });

    const upstreamResp = await fetchGasWithManualRedirect(gasUrl, bodyStr);
    const upstreamText = await upstreamResp.text();

    try {
      const jsonCheck = JSON.parse(upstreamText);
      return jsonResponse(jsonCheck, upstreamResp.ok ? 200 : upstreamResp.status);
    } catch (parseErr) {
      return jsonResponse({
        status: 'error',
        message: diagnoseNonJsonGasResponse(upstreamResp.status, upstreamText)
      }, 502);
    }
  } catch (err) {
    return jsonResponse({
      status: 'error',
      message: 'Gagal meneruskan permintaan ke Google Apps Script: ' + (err && err.message ? err.message : String(err))
    }, 502);
  }
}

export async function onRequestGet(context) {
  const configured = Boolean(context && context.env && context.env.GAS_API_URL);
  return jsonResponse({
    status: 'ok',
    service: 'SAJAK Cloudflare Pages Edge Proxy v2',
    configured: configured
  }, 200);
}
