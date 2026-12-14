import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { Resend } from 'resend';
import {
  buildConsultationEmailPayload,
  isResendKeyConfigured,
  validateConsultationPayload,
} from './src/utils/consultation.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/consultation', async (req, res) => {
    const validation = validateConsultationPayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please complete all required consultation fields.',
        errors: validation.errors,
      });
      return;
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!isResendKeyConfigured(apiKey)) {
      res.status(503).json({
        ok: false,
        code: 'RESEND_NOT_CONFIGURED',
        error:
          'Resend is not configured yet. Add your RESEND_API_KEY in the .env file to enable live consultation emails.',
      });
      return;
    }

    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      'VANCE.DEV Consultation <onboarding@resend.dev>';
    const toEmail =
      process.env.CONSULTATION_TO_EMAIL?.trim() || 'hello@vance.dev';

    try {
      const resend = new Resend(apiKey);
      const emailPayload = buildConsultationEmailPayload(validation.data, {
        from: fromEmail,
        to: toEmail,
      });

      const { data, error } = await resend.emails.send(emailPayload);
      if (error) {
        console.error('Resend API error:', error);
        res.status(502).json({
          ok: false,
          code: 'RESEND_API_ERROR',
          error:
            error.message ||
            'Unable to deliver consultation email via Resend. Please verify your API key and sender domain.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        id: data?.id ?? null,
      });
    } catch (err) {
      console.error('Unexpected consultation handler error:', err);
      res.status(500).json({
        ok: false,
        code: 'INTERNAL_ERROR',
        error: 'Unexpected server error while sending consultation request.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
