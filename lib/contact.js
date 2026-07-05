import nodemailer from "nodemailer";

const DEFAULT_TO_EMAIL = "info@primedesignindia.com";

function clean(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function smtpConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);

  if (!host) {
    return null;
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  return {
    host,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: user && pass ? { user, pass } : undefined
  };
}

async function requestPayload(request) {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return request.json();
  }

  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

export async function handleContactRequest(request) {
  const payload = await requestPayload(request);
  const firstName = clean(payload.fname);
  const lastName = clean(payload.lname);
  const name = clean(payload.name) || clean(`${firstName} ${lastName}`);
  const email = clean(payload.email);
  const message = clean(payload.message);

  if (name.length < 4) {
    return Response.json({ type: "error", text: "Name is too short or empty!" }, { status: 400 });
  }

  if (!isEmail(email)) {
    return Response.json({ type: "error", text: "Please enter a valid email!" }, { status: 400 });
  }

  if (message.length < 3) {
    return Response.json(
      { type: "error", text: "Too short message! Please enter something." },
      { status: 400 }
    );
  }

  const config = smtpConfig();
  if (!config) {
    return Response.json(
      {
        type: "error",
        text: "Email service is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and CONTACT_TO."
      },
      { status: 503 }
    );
  }

  const to = process.env.CONTACT_TO || DEFAULT_TO_EMAIL;
  const from = process.env.CONTACT_FROM || to;
  const transporter = nodemailer.createTransport(config);

  await transporter.sendMail({
    to,
    from,
    replyTo: `${name} <${email}>`,
    subject: "New mail via contact form",
    text: `${message}\r\n\r\n-${name}\r\n\r\nEmail : ${email}`
  });

  let confirmationSent = true;
  try {
    await transporter.sendMail({
      to: email,
      from,
      replyTo: DEFAULT_TO_EMAIL,
      subject: "We received your message - Prime Design India",
      text: [
        `Hi ${name},`,
        "",
        "Thank you for contacting Prime Design India Engineering.",
        "We have received your message and will get back to you shortly.",
        "",
        "Your message:",
        message,
        "",
        "Regards,",
        "Prime Design India Engineering"
      ].join("\r\n")
    });
  } catch (error) {
    confirmationSent = false;
    console.error("Contact confirmation email could not be sent.", error);
  }

  return Response.json({
    type: "success",
    confirmationSent,
    text: confirmationSent
      ? `Hi ${name}, thank you for your email. A confirmation has been sent to ${email}.`
      : `Hi ${name}, your message was received, but we could not send the confirmation email.`
  });
}
