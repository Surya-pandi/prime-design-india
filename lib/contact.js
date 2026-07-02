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

  return Response.json({
    type: "success",
    text: `Hi ${name}, thank you for your email, we will get back to you shortly.`
  });
}
