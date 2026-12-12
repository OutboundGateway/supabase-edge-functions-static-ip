import { proxiedFetch } from "../_shared/proxy.ts";

const IP_URL = "https://outboundgateway.com/ip/";

Deno.serve(async () => {
  const [direct, proxied] = await Promise.all([
    fetch(IP_URL).then((res) => res.json()),
    proxiedFetch(IP_URL).then((res) => res.json()),
  ]);

  return Response.json({
    region: Deno.env.get("SB_REGION"),
    direct_ip: direct.ip,
    proxied_ip: proxied.ip,
  });
});
