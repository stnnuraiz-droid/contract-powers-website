import nodemailer, { type SendMailOptions } from "nodemailer";

import { getSmtpConfig } from "./get-smtp-config";

/** Sends one message through the configured SMTP mailbox to CONTACT_EMAIL_RECIPIENT. */
export async function sendMail(options: SendMailOptions): Promise<void> {
  const config = getSmtpConfig();
  const fromAddress = config.fromName ? `${config.fromName} <${config.user}>` : config.user;

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure,
    auth: { user: config.user, pass: config.password },
    // A stuck mail server must not hold the visitor's request (nodemailer waits minutes by default).
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  await transporter.sendMail({ from: fromAddress, to: config.recipient, ...options });
}
