// Sends email through Resend's HTTP API (https://resend.com) — no extra package needed.
// Without RESEND_API_KEY the message is printed to the server console instead,
// which is handy in local development.

export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log(
      `[mail] RESEND_API_KEY not set — would send to ${opts.to}\n` +
        `Subject: ${opts.subject}\n${opts.text}`,
    );
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM ?? "J's Deluxe <onboarding@resend.dev>",
      to: opts.to,
      subject: opts.subject,
      text: opts.text,
    }),
  });

  if (!res.ok) {
    throw new Error(`Email send failed (${res.status}): ${await res.text()}`);
  }
}
