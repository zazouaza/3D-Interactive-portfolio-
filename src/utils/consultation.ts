import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from './validation.ts';

const PLACEHOLDER_KEY_PREFIXES = [
  'my_',
  'your_',
  'replace_',
  'placeholder',
  're_xxx',
  're_your',
  'test_placeholder',
];

export interface ConsultationEmailConfig {
  from: string;
  to: string;
}

export interface ConsultationEmailPayload {
  from: string;
  to: string[];
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}

export function isResendKeyConfigured(apiKey: string | undefined): boolean {
  if (!apiKey) return false;
  const trimmed = apiKey.trim();
  if (trimmed.length < 8) return false;
  const lower = trimmed.toLowerCase();
  if (PLACEHOLDER_KEY_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return false;
  }
  return true;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateConsultationPayload(body: unknown): {
  valid: boolean;
  data?: ContactFormInput;
  errors: ContactFormErrors;
} {
  if (!body || typeof body !== 'object') {
    return {
      valid: false,
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        message:
          'Please include a brief project or role note (at least 10 characters).',
      },
    };
  }

  const record = body as Record<string, unknown>;
  const input: ContactFormInput = {
    name: typeof record.name === 'string' ? record.name.trim() : '',
    email: typeof record.email === 'string' ? record.email.trim() : '',
    topic:
      typeof record.topic === 'string' && record.topic.trim().length > 0
        ? record.topic.trim()
        : 'General Inquiry',
    message: typeof record.message === 'string' ? record.message.trim() : '',
  };

  const result = validateContactForm(input);
  if (!result.valid) {
    return { valid: false, errors: result.errors };
  }

  return { valid: true, data: input, errors: {} };
}

export function buildConsultationEmailPayload(
  input: ContactFormInput,
  config: ConsultationEmailConfig,
): ConsultationEmailPayload {
  const safeName = escapeHtml(input.name.trim());
  const safeEmail = escapeHtml(input.email.trim());
  const safeTopic = escapeHtml(input.topic.trim());
  const safeMessage = escapeHtml(input.message.trim()).replace(/\n/g, '<br />');

  const subject = `[Consultation] ${input.topic.trim()} — ${input.name.trim()}`;

  const text = [
    `New Consultation Inquiry`,
    ``,
    `From: ${input.name.trim()} <${input.email.trim()}>`,
    `Scope: ${input.topic.trim()}`,
    ``,
    `Brief:`,
    input.message.trim(),
  ].join('\n');

  const html = `
    <div style="background-color:#050505;color:#ffffff;font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;padding:32px;border:1px solid #222226;border-radius:8px;max-width:600px;">
      <p style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#888888;margin:0 0 12px 0;">
        NEW CONSULTATION REQUEST
      </p>
      <h1 style="font-size:22px;font-weight:600;margin:0 0 24px 0;color:#ffffff;">
        ${safeTopic}
      </h1>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1e1e22;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;width:110px;">Name</td>
          <td style="padding:10px 0;border-bottom:1px solid #1e1e22;color:#ffffff;font-size:14px;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1e1e22;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;">Email</td>
          <td style="padding:10px 0;border-bottom:1px solid #1e1e22;color:#ffffff;font-size:14px;">${safeEmail}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1e1e22;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;">Scope</td>
          <td style="padding:10px 0;border-bottom:1px solid #1e1e22;color:#ffffff;font-size:14px;">${safeTopic}</td>
        </tr>
      </table>
      <p style="font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#888888;margin:0 0 8px 0;">
        Project / Role Brief
      </p>
      <div style="background-color:#0b0b0e;border:1px solid #1e1e22;border-radius:4px;padding:16px;font-size:14px;line-height:1.6;color:#e5e5e7;">
        ${safeMessage}
      </div>
    </div>
  `.trim();

  return {
    from: config.from.trim(),
    to: [config.to.trim()],
    replyTo: input.email.trim(),
    subject,
    html,
    text,
  };
}
