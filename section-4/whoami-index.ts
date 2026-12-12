Deno.serve(async () => {
  const res = await fetch("https://outboundgateway.com/ip/");
  const { ip } = await res.json();

  return Response.json({
    egress_ip: ip,
    region: Deno.env.get("SB_REGION"),
  });
});
