import test from "node:test";
import assert from "node:assert/strict";
import { handleContact } from "../lib/contact.js";

const env = {
  SMTP_USER: "sender@example.com",
  SMTP_PASSWORD: "test-password"
};
const validPayload = {
  name: "Recruiter",
  email: "recruiter@example.com",
  subject: "Job opportunity",
  message: "I would like to discuss a backend engineering role.",
  company_site: ""
};

test("rejects invalid form data without sending email", async () => {
  let sent = false;
  const result = await handleContact({ ...validPayload, email: "bad-email" }, {
    env,
    sendMail: async () => { sent = true; }
  });

  assert.equal(result.status, 400);
  assert.equal(sent, false);
});

test("filled honeypot submissions succeed without sending email", async () => {
  let sent = false;
  const result = await handleContact({ ...validPayload, company_site: "spam" }, {
    env,
    sendMail: async () => { sent = true; }
  });

  assert.equal(result.status, 200);
  assert.equal(sent, false);
});

test("sends valid messages to the portfolio inbox and sets reply-to", async () => {
  let sentMail;
  const result = await handleContact(validPayload, {
    env,
    sendMail: async (mail) => { sentMail = mail; }
  });

  assert.equal(result.status, 200);
  assert.equal(sentMail.to, "rajlaxmi.rm2@gmail.com");
  assert.equal(sentMail.replyTo, validPayload.email);
  assert.match(sentMail.subject, /Job opportunity/);
  assert.match(sentMail.text, /Recruiter/);
});

test("returns a clear configuration error when SMTP credentials are missing", async () => {
  const result = await handleContact(validPayload, { env: {} });

  assert.equal(result.status, 503);
  assert.equal(result.body.success, false);
});
