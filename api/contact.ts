import nodemailer from 'nodemailer';

const allowedAttachmentExtensions = ['pdf', 'dwg', 'step', 'stp'];
// Vercel rejects request bodies over 4.5 MB; keep in sync with maxAttachmentSizeMb in src/lib/contact.ts.
const maxAttachmentSizeBytes = 4 * 1024 * 1024;
const maxFieldLength = 200;
const maxMessageLength = 10_000;

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const getFileExtension = (filename: string) => {
  const parts = filename.split('.');
  return parts.length > 1 ? parts[parts.length - 1]?.toLowerCase() ?? '' : '';
};

export default {
  async fetch(request: Request) {
    if (request.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT) || 465;
    const user = process.env.SMTP_USER?.trim();
    // Google shows app passwords in groups of four; the spaces are not part of the password.
    const password = host === 'smtp.gmail.com' ? process.env.SMTP_PASSWORD?.replace(/\s/g, '') : process.env.SMTP_PASSWORD;
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

    if (!user || !password || !toEmail) {
      const missing = Object.entries({ SMTP_USER: user, SMTP_PASSWORD: password, CONTACT_TO_EMAIL: toEmail })
        .filter(([, value]) => !value)
        .map(([setting]) => setting);
      console.error('Contact form is not configured. Missing:', missing.join(', '));
      return Response.json({ error: 'Server email settings are not configured.', missing }, { status: 500 });
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return Response.json({ error: 'Invalid form submission.' }, { status: 400 });
    }

    // Honeypot: hidden from people, so only bots fill it in. Pretend success.
    if (String(formData.get('website') ?? '').trim()) {
      return Response.json({ ok: true });
    }

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const service = String(formData.get('service') ?? '').trim();
    const specialization = String(formData.get('specialization') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const consent = String(formData.get('consent') ?? '').trim();
    const attachmentValue = formData.get('attachment');

    if (!name || !email || !service || !message || consent !== 'true') {
      return Response.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    if (
      [name, email, service, specialization].some((value) => value.length > maxFieldLength) ||
      message.length > maxMessageLength
    ) {
      return Response.json({ error: 'One or more fields are too long.' }, { status: 400 });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return Response.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    let attachments: Array<{ filename: string; content: Buffer }> | undefined;

    if (attachmentValue instanceof File && attachmentValue.size > 0) {
      const extension = getFileExtension(attachmentValue.name);

      if (!allowedAttachmentExtensions.includes(extension)) {
        return Response.json({ error: 'Attachment type must be PDF, DWG, STEP, or STP.' }, { status: 400 });
      }

      if (attachmentValue.size > maxAttachmentSizeBytes) {
        return Response.json({ error: 'Attachment must be under 4MB.' }, { status: 400 });
      }

      attachments = [
        {
          filename: attachmentValue.name,
          content: Buffer.from(await attachmentValue.arrayBuffer()),
        },
      ];
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeService = escapeHtml(service);
    const safeSpecialization = escapeHtml(specialization || 'General');
    const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');

    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user, pass: password },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 30_000,
    });

    try {
      await transport.sendMail({
        from: { name: 'ADK Website', address: user },
        to: toEmail,
        replyTo: { name, address: email },
        subject: `New ADK contact inquiry from ${name}`,
        html: `
          <h2>New Contact Inquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Service:</strong> ${safeService}</p>
          <p><strong>Specialization:</strong> ${safeSpecialization}</p>
          <p><strong>Consent:</strong> Yes</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        `,
        text: [
          'New Contact Inquiry',
          `Name: ${name}`,
          `Email: ${email}`,
          `Service: ${service}`,
          `Specialization: ${specialization || 'General'}`,
          'Consent: Yes',
          'Message:',
          message,
        ].join('\n'),
        attachments,
      });
    } catch (error) {
      const { code, responseCode, response } = error as { code?: string; responseCode?: number; response?: string };
      console.error('Contact email failed:', code, responseCode, response);
      return Response.json({ error: 'Email delivery failed.' }, { status: 502 });
    }

    return Response.json({ ok: true });
  },
};
