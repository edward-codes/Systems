import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function isEmailConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

/**
 * Sends a real email to the appointment requester the moment their
 * appointment status changes (Approved / Declined / Rescheduled).
 *
 * Requires a free EmailJS account — see README "Turn on real email
 * confirmations" for the 5-minute setup. Until configured, this
 * safely no-ops and logs to the console instead of throwing.
 */
export async function sendStatusEmail({ toEmail, toName, appointmentTitle, status, date, notes }) {
  if (!toEmail) return { skipped: true, reason: "no-recipient" };

  if (!isEmailConfigured()) {
    console.info(
      `[SAMS] Email not sent — EmailJS isn't configured yet. Would have told ${toEmail} that "${appointmentTitle}" is now ${status}.`
    );
    return { skipped: true, reason: "not-configured" };
  }

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email: toEmail,
        to_name: toName || "there",
        appointment_title: appointmentTitle,
        status,
        appointment_date: date,
        notes: notes || "",
      },
      { publicKey: PUBLIC_KEY }
    );
    return { success: true };
  } catch (err) {
    console.error("[SAMS] Failed to send status email:", err);
    return { success: false, error: err };
  }
}
