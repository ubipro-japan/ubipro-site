const SUBMIT_URL = "https://api.web3forms.com/submit";
// Same Web3Forms key as the main PROSKU page (delivers to prosku_info@ubipro.net).
const PROSKU_WEB3FORMS_ACCESS_KEY = "6e101580-8e00-41c1-953d-bc3e1a29f74f";
const OFFER_TAG = "営業メールLP（初回10%オフ対象）";

export async function post(payload: Record<string, string>) {
  const response = await fetch(SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: PROSKU_WEB3FORMS_ACCESS_KEY,
      from_name: "UbiPro Website (PROSKU offer)",
      offer: OFFER_TAG,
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
