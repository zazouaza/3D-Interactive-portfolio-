import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildConsultationEmailPayload,
  escapeHtml,
  isResendKeyConfigured,
  validateConsultationPayload,
} from './consultation.ts';

test('isResendKeyConfigured rejects empty and placeholder keys', () => {
  assert.equal(isResendKeyConfigured(undefined), false);
  assert.equal(isResendKeyConfigured(''), false);
  assert.equal(isResendKeyConfigured('   '), false);
  assert.equal(isResendKeyConfigured('MY_RESEND_API_KEY'), false);
  assert.equal(isResendKeyConfigured('re_your_api_key_here'), false);
  assert.equal(isResendKeyConfigured('re_xxxxxxxxx'), false);
  assert.equal(isResendKeyConfigured('re_1234567890abcdef'), true);
});

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml(`<script>alert("xss") & 'test'</script>`),
    '&lt;script&gt;alert(&quot;xss&quot;) &amp; &#39;test&#39;&lt;/script&gt;',
  );
});

test('validateConsultationPayload rejects malformed payloads and accepts valid ones', () => {
  const invalid = validateConsultationPayload({
    name: 'A',
    email: 'invalid',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateConsultationPayload({
    name: '  Alex Rivera ',
    email: ' alex@acme.dev ',
    topic: 'Architecture Advisory',
    message: 'Need distributed systems consultation for Q3 rollout.',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.data?.name, 'Alex Rivera');
  assert.equal(valid.data?.email, 'alex@acme.dev');
  assert.equal(valid.data?.topic, 'Architecture Advisory');
});

test('buildConsultationEmailPayload produces formatted Resend email with escaped HTML and replyTo', () => {
  const payload = buildConsultationEmailPayload(
    {
      name: 'Jordan <Lead>',
      email: 'jordan@company.io',
      topic: 'Distributed Systems Build',
      message: 'Line 1\nLine 2 & <details>',
    },
    {
      from: 'VANCE.DEV Consultation <onboarding@resend.dev>',
      to: 'hello@vance.dev',
    },
  );

  assert.equal(payload.from, 'VANCE.DEV Consultation <onboarding@resend.dev>');
  assert.deepEqual(payload.to, ['hello@vance.dev']);
  assert.equal(payload.replyTo, 'jordan@company.io');
  assert.equal(
    payload.subject,
    '[Consultation] Distributed Systems Build — Jordan <Lead>',
  );
  assert.match(payload.html, /Jordan &lt;Lead&gt;/);
  assert.match(payload.html, /Line 1<br \/>Line 2 &amp; &lt;details&gt;/);
  assert.match(payload.text, /Line 1\nLine 2 & <details>/);
});
