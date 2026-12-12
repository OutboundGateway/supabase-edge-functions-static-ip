# Static IPs for Supabase Edge Functions

Code for the OutboundGateway article "Static IPs for Supabase Edge Functions Integrations". The `whoami` Edge Function sends a request through an HTTPS proxy, so a partner API sees one of your two fixed OutboundGateway IP addresses and can allowlist them.

## What's in the repo

| **Path** | **What it does** |
| --- | --- |
| `section-4/whoami-index.ts` | First version of `whoami`. Returns the function's direct egress IP and region |
| `supabase/functions/_shared/proxy.ts` | `proxiedFetch`: a `fetch` that sends the request through the OutboundGateway proxy |
| `supabase/functions/whoami/index.ts` | Returns `direct_ip` and `proxied_ip` side by side |
| `clients/call_whoami.py`, `clients/call_whoami.mjs` | Call the deployed function once and print the response |
| `supabase/config.jsonc` | Supabase project config, with `verify_jwt` set to `true` for `whoami` |
| `supabase/.env.example` | The four proxy values for local runs |

## Requirements

- A Supabase project (the Free plan works) and an access token from https://supabase.com/dashboard/account/tokens
- Node.js 20 or later (the Supabase CLI runs through `npx`)
- Python 3 with `requests`, if you use the Python client
- An OutboundGateway account for the proxy host, port, username, password, and your two static IPs: https://outboundgateway.com

## Setup

Commands are for Command Prompt on Windows. On macOS and Linux, set variables with `export NAME="value"` and run Python with `python3`.

1. Link the project folder to your Supabase project:

```bash
set "SUPABASE_ACCESS_TOKEN=sbp_your_token"
set "SUPABASE_DB_PASSWORD=your-database-password"
npx supabase link --project-ref your-project-ref
```

2. Store the proxy details from OutboundGateway's "Proxy info" page as secrets:

```bash
npx supabase secrets set OG_PROXY_HOST=<your-proxy-host> OG_PROXY_PORT=<your-port> OG_PROXY_USER=yourname "OG_PROXY_PASS=yourpassword"
```

3. Deploy `whoami`:

```bash
npx supabase functions deploy whoami --yes
```

4. Call it. Get the publishable key with `npx supabase projects api-keys` (the row that starts with `sb_publishable_`):

```bash
set "FUNCTION_URL=https://your-project-ref.supabase.co/functions/v1/whoami"
set "SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key"
pip install -r clients/requirements.txt
py clients/call_whoami.py
```

The response looks like this, with your own addresses:

```bash
{'region': 'eu-central-1', 'direct_ip': '198.51.100.24', 'proxied_ip': '203.0.113.10'}
```

`proxied_ip` should be one of the two IPs on your "Proxy info" page. Add both to the partner's allowlist.

To try the first, direct-only version of `whoami`, copy `section-4/whoami-index.ts` over `supabase/functions/whoami/index.ts` and deploy again.

## Running locally

Local runs need Docker Desktop. Copy `supabase/.env.example` to `supabase/.env.local`, fill in the values, then:

```bash
npx supabase start
npx supabase functions serve --env-file supabase/.env.local
```

From a second terminal, point `FUNCTION_URL` at `http://127.0.0.1:54321/functions/v1/whoami`, set `SUPABASE_PUBLISHABLE_KEY` to the local key that `supabase start` prints, and run `py clients/call_whoami.py`.

`.env.local` is in `.gitignore`. Keep real credentials out of the repo.
