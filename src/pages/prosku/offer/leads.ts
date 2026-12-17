const SUBMIT_URL = "https://api.web3forms.com/submit";
// Same Web3Forms key as the main PROSKU page (delivers to prosku_info@ubipro.net).
const PROSKU_WEB3FORMS_ACCESS_KEY = "6e101580-8e00-41c1-953d-bc3e1a29f74f";
export type LeadSource = "lp" | "site";
const SOURCE = {
  lp: { from: "UbiPro Website (PROSKU offer)", tag: "営業メールLP（初回10%オフ対象）" },
  site: { from: "UbiPro Website (PROSKU)", tag: "公式サイト /prosku（割引なし）" },
} as const;

export async function post(payload: Record<string, string>, source: LeadSource = "lp") {
  const response = await fetch(SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: PROSKU_WEB3FORMS_ACCESS_KEY,
      from_name: SOURCE[source].from,
      offer: SOURCE[source].tag,
      ...payload,
    }),
  });
  let parsed: { success?: boolean; message?: string } = {};
  try {
    parsed = JSON.parse(await response.text());
  } catch {
    // keep empty
  }
  if (!(response.ok && parsed?.success)) throw new Error(parsed?.message || `HTTP ${response.status}`);
}
