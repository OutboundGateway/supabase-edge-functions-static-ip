const res = await fetch(process.env.FUNCTION_URL, {
  headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY },
});
if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
console.log(JSON.stringify(await res.json()));
