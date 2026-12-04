// Client-side conversion events. Safe to call when a tracker isn't configured.

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    __TRACKING__?: { adsLeadSendTo?: string };
  }
}

/** Fire once per successful lead form submission. */
export function trackLead(details: { projectType?: string; budgetRange?: string; leadId?: string }) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "generate_lead", {
      project_type: details.projectType,
      budget_range: details.budgetRange,
    });
    const sendTo = window.__TRACKING__?.adsLeadSendTo;
    if (sendTo) {
      // transaction_id stops Google Ads double-counting the same lead
      window.gtag?.("event", "conversion", { send_to: sendTo, transaction_id: details.leadId });
    }
    window.fbq?.("track", "Lead", { content_category: details.projectType }, { eventID: details.leadId });
  } catch {
    // Tracking must never break the form.
  }
}

/** Fire when someone clicks a WhatsApp / call / email link. */
export function trackContactClick(channel: "whatsapp" | "phone" | "email") {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "contact_click", { channel });
    window.fbq?.("track", "Contact", { channel });
  } catch {}
}
