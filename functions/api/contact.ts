interface ContactPayload {
  formType?: "contact" | "newsletter";
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  message?: string;
  source?: string;
  phone?: string;
}

interface Env {
  RESEND_API_KEY?: string;
  TWILIO_ACCOUNT_SID?: string;
  TWILIO_AUTH_TOKEN?: string;
  TWILIO_WHATSAPP_FROM?: string;
  WHATSAPP_NOTIFY_NUMBER?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) =>
    ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]!,
  );

const normalizePhoneNumber = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("256")) return digits;
  if (digits.startsWith("0")) return `256${digits.slice(1)}`;
  return digits;
};

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ message: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json; charset=utf-8", Allow: "POST" },
    });
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json({ message: "Invalid request body" }, 400);
  }

  const {
    formType = "contact",
    name = "",
    email = "",
    company = "",
    service = "",
    message = "",
    source = "",
    phone = "",
  } = payload;

  if (!email || !message || (formType === "contact" && !name)) {
    return json({ message: "Missing required fields" }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json({ message: "Contact notifications are not configured" }, 503);
  }

  const safe = Object.fromEntries(
    Object.entries({ name, email, company, service, message, source, phone }).map(
      ([key, value]) => [key, escapeHtml(value)],
    ),
  ) as Record<string, string>;
  const subject =
    formType === "newsletter"
      ? `New Newsletter Subscription from ${email}`
      : `New Contact Form Submission from ${name}`;
  const emailHtml =
    formType === "newsletter"
      ? `<h2>New Newsletter Subscription</h2><p><strong>Email:</strong> ${safe.email}</p>${safe.name ? `<p><strong>Name:</strong> ${safe.name}</p>` : ""}${safe.source ? `<p><strong>Source:</strong> ${safe.source}</p>` : ""}<p><strong>Message:</strong> ${safe.message.replace(/\n/g, "<br>")}</p>`
      : `<h2>New Contact Form Submission</h2><p><strong>Name:</strong> ${safe.name}</p><p><strong>Email:</strong> ${safe.email}</p>${safe.company ? `<p><strong>Company:</strong> ${safe.company}</p>` : ""}${safe.service ? `<p><strong>Service:</strong> ${safe.service}</p>` : ""}${safe.phone ? `<p><strong>Phone:</strong> ${safe.phone}</p>` : ""}${safe.source ? `<p><strong>Source:</strong> ${safe.source}</p>` : ""}<p><strong>Message:</strong></p><p>${safe.message.replace(/\n/g, "<br>")}</p>`;

  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Shakes Digital <onboarding@resend.dev>",
      to: ["shakesdigital@gmail.com"],
      subject,
      html: emailHtml,
      reply_to: email,
    }),
  });

  if (!emailResponse.ok) {
    return json({ message: "Failed to send email" }, 502);
  }

  const accountSid = env.TWILIO_ACCOUNT_SID;
  const authToken = env.TWILIO_AUTH_TOKEN;
  const whatsappFrom = env.TWILIO_WHATSAPP_FROM;
  if (accountSid && authToken && whatsappFrom) {
    const whatsappTo = normalizePhoneNumber(
      env.WHATSAPP_NOTIFY_NUMBER || "256705718590",
    );
    const whatsappText =
      formType === "newsletter"
        ? [`New newsletter subscription`, `Email: ${email}`, name && `Name: ${name}`, source && `Source: ${source}`]
            .filter(Boolean)
            .join("\n")
        : [`New contact form submission`, `Name: ${name}`, `Email: ${email}`, service && `Service: ${service}`, company && `Company: ${company}`, source && `Source: ${source}`, `Message: ${message}`]
            .filter(Boolean)
            .join("\n");
    await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(`${accountSid}:${authToken}`)}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          From: whatsappFrom,
          To: `whatsapp:+${whatsappTo}`,
          Body: whatsappText,
        }),
      },
    ).catch(() => undefined);
  }

  return json({ message: "Notification sent successfully" });
};
