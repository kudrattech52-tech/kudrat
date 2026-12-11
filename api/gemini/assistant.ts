import type { IncomingMessage, ServerResponse } from 'http';
import { handleAssistantQuery, type AssistantRequest } from '../../src/server/geminiService';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    let payload: AssistantRequest;
    if (typeof req.body === 'string') {
      payload = JSON.parse(req.body) as AssistantRequest;
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body as AssistantRequest;
    } else {
      const chunks: Buffer[] = [];
      for await (const chunk of req) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      payload = (raw ? JSON.parse(raw) : {}) as AssistantRequest;
    }

    const answer = await handleAssistantQuery(payload);
    res.status(200).json({ success: true, answer });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
}
