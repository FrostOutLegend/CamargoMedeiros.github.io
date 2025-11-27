// worker/src/index.js
export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // Preflight CORS
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() })
    }

    if (url.pathname === "/health") {
      return json({ ok: true, ts: Date.now() })
    }

    if (url.pathname === "/cpf" && request.method === "GET") {
      const cpf = url.searchParams.get("cpf")
      if (!cpf) return json({ error: "cpf obrigatório" }, 400)
      // Exemplo de uso de secret
      const hasJwt = Boolean(env.JWT_SECRET)
      return json({ cpf, valido: true, jwtConfigured: hasJwt })
    }

    return json({ error: "Not Found" }, 404)
  }
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "https://medeiroscamargo.adv.br",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json; charset=utf-8"
  }
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders() })
}
