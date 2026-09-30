// Keeps the campaign tags (utm_*) a visitor arrived with, so an enquiry sent
// later in the same visit still says which post or video brought them. The
// tags stay in this browser tab (sessionStorage) and only leave it inside a
// form the visitor chooses to submit.
const STORAGE_KEY = 'curcible.utm';

export const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

// Call once on load. A new set of tags replaces the old one; a page without
// tags leaves the saved ones alone.
export function captureCampaign(search = window.location.search) {
  const params = new URLSearchParams(search);
  const tags = {};
  for (const field of UTM_FIELDS) {
    const value = params.get(field);
    if (value) tags[field] = value.slice(0, 200);
  }
  if (Object.keys(tags).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(tags));
  } catch {
    // Storage can be blocked (private mode, strict settings); forms still work without it.
  }
}

export function readCampaign() {
  try {
    const tags = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    return tags && typeof tags === 'object' ? tags : {};
  } catch {
    return {};
  }
}
