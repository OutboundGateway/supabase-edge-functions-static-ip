function secret(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing secret ${name}. Run: supabase secrets set ${name}=...`);
  return value;
}

const client = Deno.createHttpClient({
  proxy: {
    url: `https://${secret("OG_PROXY_HOST")}:${secret("OG_PROXY_PORT")}`,
    basicAuth: { username: secret("OG_PROXY_USER"), password: secret("OG_PROXY_PASS") },
  },
});

// Same signature as fetch, but the request leaves from your OutboundGateway IP
export function proxiedFetch(input: string | URL | Request, init: RequestInit = {}) {
  return fetch(input, { ...init, client });
}
