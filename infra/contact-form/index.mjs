// Optional AWS Lambda handler for the website contact form.
// Deploy on Node.js 20+ with a Lambda function URL, then put that URL in
// src/config.json -> formEndpoint and rebuild.
//
// Environment variables:
//   TO_EMAIL        address that receives requests (your domain email)
//   FROM_EMAIL      SES-verified sender on your domain, e.g. website@yourdomain
//   ALLOWED_ORIGIN  https://www.yourdomain
//
// IAM: the function role needs ses:SendEmail on the FROM_EMAIL identity.
// Set CORS on the function URL to allow ALLOWED_ORIGIN, method POST, header content-type.
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const ses = new SESv2Client({});
const FIELDS = ['name', 'email', 'company', 'role', 'segment', 'plan', 'sites', 'message', 'consent'];
const clip = (s, n) => String(s ?? '').replace(/[\r\n]+/g, (m) => (n > 200 ? m : ' ')).slice(0, n);

export const handler = async (event) => {
  const origin = event.headers?.origin || '';
  if (process.env.ALLOWED_ORIGIN && origin !== process.env.ALLOWED_ORIGIN) return { statusCode: 403, body: 'Forbidden' };
  if (event.requestContext?.http?.method !== 'POST') return { statusCode: 405, body: 'Method not allowed' };

  let data;
  try { data = JSON.parse(event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString() : event.body); }
  catch { return { statusCode: 400, body: 'Invalid JSON' }; }

  const d = Object.fromEntries(FIELDS.map((k) => [k, clip(data[k], k === 'message' ? 4000 : 200)]));
  if (!d.name || !d.company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || d.consent !== 'yes') {
    return { statusCode: 422, body: 'Missing required fields' };
  }

  const text = FIELDS.map((k) => `${k}: ${d[k] || '-'}`).join('\n');
  await ses.send(new SendEmailCommand({
    FromEmailAddress: process.env.FROM_EMAIL,
    Destination: { ToAddresses: [process.env.TO_EMAIL] },
    ReplyToAddresses: [d.email],
    Content: { Simple: { Subject: { Data: `Early access request: ${d.company}` }, Body: { Text: { Data: text } } } }
  }));
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: '{"ok":true}' };
};
