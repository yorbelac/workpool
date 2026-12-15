import { Resend, type Attachment } from "resend";

// Resend inbound webhook (event: email.received).
// Forwards every message sent to *@workpool.app to FORWARD_TO, with Reply-To
// set to the original sender so replying from your inbox goes straight back.

const addressOf = (s: string) => (s.match(/<([^>]+)>/)?.[1] ?? s).trim().toLowerCase();
const nameOf = (s: string) => s.replace(/<[^>]+>/, "").replace(/"/g, "").trim();

export async function POST(request: Request) {
  const { RESEND_API_KEY, RESEND_WEBHOOK_SECRET, FORWARD_TO, FORWARD_FROM } = process.env;
  if (!RESEND_API_KEY || !RESEND_WEBHOOK_SECRET || !FORWARD_TO) {
    return new Response("Forwarding not configured", { status: 500 });
  }
  const forwardFrom = FORWARD_FROM ?? "forward@workpool.app";
  const resend = new Resend(RESEND_API_KEY);

  const payload = await request.text();
  let event;
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: request.headers.get("svix-id") ?? "",
        timestamp: request.headers.get("svix-timestamp") ?? "",
        signature: request.headers.get("svix-signature") ?? "",
      },
      webhookSecret: RESEND_WEBHOOK_SECRET,
    });
  } catch {
    return new Response("Invalid signature", { status: 401 });
  }
  if (event.type !== "email.received") return new Response("Ignored");

  const id = event.data.email_id;
  // Never forward our own forwards (guards against loops).
  if (addressOf(event.data.from) === addressOf(forwardFrom)) return new Response("Skipped");

  const { data: email, error } = await resend.emails.receiving.get(id);
  if (error || !email) return new Response(`Fetch failed: ${error?.message}`, { status: 502 });

  let attachments: Attachment[] | undefined;
  if (email.attachments.length > 0) {
    const { data: list, error: attError } = await resend.emails.receiving.attachments.list({ emailId: id });
    if (attError || !list) return new Response(`Attachments failed: ${attError?.message}`, { status: 502 });
    attachments = list.data.map((a) => ({
      path: a.download_url,
      filename: a.filename,
      contentType: a.content_type,
      contentId: a.content_disposition === "inline" ? a.content_id : undefined,
    }));
  }

  const senderName = nameOf(email.from) || addressOf(email.from);
  const recipients = email.received_for.length > 0 ? email.received_for : email.to;
  const note = `Forwarded from ${email.from} to ${recipients.join(", ")}`;

  const { error: sendError } = await resend.emails.send(
    {
      from: `${senderName} via Workpool <${forwardFrom}>`,
      to: FORWARD_TO,
      replyTo: email.reply_to?.length ? email.reply_to : email.from,
      subject: email.subject || "(no subject)",
      html: email.html ?? undefined,
      text: email.text ? `${note}\n\n${email.text}` : note,
      attachments,
    },
    { idempotencyKey: `forward-${id}` },
  );
  if (sendError) return new Response(`Forward failed: ${sendError.message}`, { status: 502 });

  return new Response("Forwarded");
}
