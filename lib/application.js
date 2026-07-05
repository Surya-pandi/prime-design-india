import nodemailer from "nodemailer";

const DEFAULT_TO_EMAIL = "info@primedesignindia.com";
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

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

function jsonError(text, status = 400) {
  return Response.json({ type: "error", text }, { status });
}

async function attachmentFromFile(file) {
  if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
    return null;
  }

  if (file.size > MAX_ATTACHMENT_BYTES) {
    throw new Error("Resume file must be 5 MB or smaller.");
  }

  return {
    filename: file.name || "resume",
    content: Buffer.from(await file.arrayBuffer()),
    contentType: file.type || "application/octet-stream"
  };
}

function applicationBody(type, data) {
  if (type === "job") {
    return [
      "New job application",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Position: ${data.position}`,
      `Experience: ${data.experience}`,
      `Current Location: ${data.location}`,
      "",
      "Message:",
      data.message || "-"
    ].join("\r\n");
  }

  return [
    "New internship application",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `College: ${data.college}`,
    `Course: ${data.course}`,
    `Internship Area: ${data.area}`,
    `Duration: ${data.duration}`,
    `Preferred Start Date: ${data.startDate}`,
    "",
    "Message:",
    data.message || "-"
  ].join("\r\n");
}

export async function handleApplicationRequest(request) {
  const formData = await request.formData();
  const type = clean(formData.get("applicationType")).toLowerCase();
  const name = clean(formData.get("name"));
  const email = clean(formData.get("email"));
  const phone = clean(formData.get("phone"));
  const message = clean(formData.get("message"));

  if (type !== "job" && type !== "internship") {
    return jsonError("Please choose a valid application type.");
  }

  if (name.length < 3) {
    return jsonError("Name is too short or empty.");
  }

  if (!isEmail(email)) {
    return jsonError("Please enter a valid email.");
  }

  if (phone.length < 6) {
    return jsonError("Please enter a valid phone number.");
  }

  const data =
    type === "job"
      ? {
          name,
          email,
          phone,
          message,
          position: clean(formData.get("position")),
          experience: clean(formData.get("experience")),
          location: clean(formData.get("location"))
        }
      : {
          name,
          email,
          phone,
          message,
          college: clean(formData.get("college")),
          course: clean(formData.get("course")),
          area: clean(formData.get("area")),
          duration: clean(formData.get("duration")),
          startDate: clean(formData.get("startDate"))
        };

  if (type === "job" && (!data.position || !data.experience)) {
    return jsonError("Please enter the position and experience.");
  }

  if (type === "internship" && (!data.college || !data.course || !data.area || !data.duration)) {
    return jsonError("Please enter college, course, internship area, and duration.");
  }

  let attachment = null;
  try {
    attachment = await attachmentFromFile(formData.get("resume"));
  } catch (error) {
    return jsonError(error.message);
  }

  const config = smtpConfig();
  if (!config) {
    return Response.json(
      {
        type: "error",
        text: "Email service is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, and APPLICATION_TO."
      },
      { status: 503 }
    );
  }

  const to = process.env.APPLICATION_TO || process.env.CONTACT_TO || DEFAULT_TO_EMAIL;
  const from = process.env.CONTACT_FROM || to;
  const transporter = nodemailer.createTransport(config);
  const label = type === "job" ? "Job" : "Internship";

  await transporter.sendMail({
    to,
    from,
    replyTo: `${name} <${email}>`,
    subject: `New ${label} Application - ${name}`,
    text: applicationBody(type, data),
    attachments: attachment ? [attachment] : []
  });

  let confirmationSent = true;
  try {
    await transporter.sendMail({
      to: email,
      from,
      replyTo: DEFAULT_TO_EMAIL,
      subject: `${label} application received - Prime Design India`,
      text: [
        `Hi ${name},`,
        "",
        `Thank you for submitting your ${label.toLowerCase()} application to Prime Design India Engineering.`,
        "We have received your details and will contact you if your profile matches a current opportunity.",
        "",
        "Regards,",
        "Prime Design India Engineering"
      ].join("\r\n")
    });
  } catch (error) {
    confirmationSent = false;
    console.error("Application confirmation email could not be sent.", error);
  }

  return Response.json({
    type: "success",
    confirmationSent,
    text: confirmationSent
      ? `Thank you ${name}, your ${label.toLowerCase()} application was submitted and a confirmation was sent to ${email}.`
      : `Thank you ${name}, your ${label.toLowerCase()} application was submitted, but we could not send the confirmation email.`
  });
}
