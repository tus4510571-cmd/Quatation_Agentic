import Fastify from 'fastify';
import cors from '@fastify/cors';
import {
  acceptQuotationSchema,
  aiProviderSettingsSchema,
  commercialSettingsSchema,
  createUserSchema,
  customerSchema,
  googleDriveSettingsSchema,
  loginSchema,
  productSchema,
  quotationInputSchema,
  sellerSettingsSchema,
  setupSchema,
  updateUserSchema,
  uploadImageSchema,
  voiceConfirmQuotationSchema,
  voiceProcessSchema,
  voiceTranscribeSchema,
} from '../../../packages/validation/src/index.ts';
import { serverEnv } from '../../../src/modules/config/env.ts';
import { loadDb } from '../../../src/modules/shared/store.ts';
import {
  createTeamUser,
  getAuthStatus,
  listUsers,
  loginWithPassword,
  logoutToken,
  requireAuthUser,
  requireRoleUser,
  setupFirstOwner,
  updateTeamUser,
} from '../../../src/modules/identity/auth.service.ts';
import {
  createCustomer,
  deleteCustomer,
  listCustomers,
  updateCustomer,
} from '../../../src/modules/customer/customer.service.ts';
import {
  createProduct,
  deleteProduct,
  listProducts,
  updateProduct,
} from '../../../src/modules/product/product.service.ts';
import {
  acceptQuotation,
  approveQuotationAndSnapshot,
  createQuotation,
  getDashboardSummary,
  getQuotationById,
  listQuotations,
  returnQuotationToDraft,
  reviseQuotation,
  submitQuotation,
  updateQuotation,
} from '../../../src/modules/quotation/quotation.service.ts';
import { generateQuotationDocument } from '../../../src/modules/document/document.service.ts';
import {
  readPrivateImageById,
  uploadPrivateImage,
} from '../../../src/modules/storage/storage.provider.ts';
import { listAuditLogs } from '../../../src/modules/audit/audit.service.ts';
import {
  getAllSettings,
  updateAiProviderSettings,
  updateCommercialSettings,
  updateSellerProfile,
} from '../../../src/modules/settings/settings.service.ts';
import {
  getAiConnectionStatus,
  testAiConnection,
} from '../../../src/modules/ai/ai-provider.registry.ts';
import { updateGoogleDriveSettings } from '../../../src/modules/google-drive/google-drive.service.ts';
import {
  confirmVoiceQuotation,
  processVoiceQuotation,
  transcribeVoiceInput,
} from '../../../src/modules/voice-quotation/voice-quotation.service.ts';

/**
 * Standalone Fastify API Server (Railway deployment target per Blueprint v1.0 Section 4 & 5).
 * Shares the exact same modular monolith services and Zod schemas as Next.js Route Handlers.
 */
const toWebHeaders = (headers: Record<string, string | string[] | undefined>): Headers => {
  const h = new Headers();
  for (const [k, v] of Object.entries(headers)) {
    if (typeof v === 'string') h.set(k, v);
    else if (Array.isArray(v)) h.set(k, v.join(', '));
  }
  return h;
};

const getErrorStatus = (err: unknown): { status: number; message: string } => {
  if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
    return {
      status: Number((err as { status: unknown }).status) || 400,
      message: String((err as { message: unknown }).message),
    };
  }
  return { status: 500, message: 'เกิดข้อผิดพลาดภายในระบบ' };
};

async function startFastifyApi() {
  loadDb();
  const app = Fastify({
    logger: true,
    bodyLimit: Math.ceil(serverEnv.maxUploadBytes * 1.4) + 2 * 1024 * 1024,
  });

  if (serverEnv.allowedOrigin) {
    await app.register(cors, {
      origin: serverEnv.allowedOrigin,
      credentials: false,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Authorization', 'Content-Type'],
    });
  }

  app.setErrorHandler((err, _req, reply) => {
    const mapped = getErrorStatus(err);
    reply.code(mapped.status).send({ error: mapped.message });
  });

  app.get('/health', async () => ({
    status: 'ok',
    service: 'auto-quotation-fastify-api',
    timestamp: new Date().toISOString(),
  }));

  app.get('/auth/status', async () => getAuthStatus());

  app.post('/auth/setup', async (req, reply) => {
    const parsed = setupSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return reply.code(201).send(await setupFirstOwner(parsed.data));
  });

  app.post('/auth/login', async (req, reply) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: 'กรุณากรอกอีเมลและรหัสผ่านให้ถูกต้อง' });
    return loginWithPassword(parsed.data.email, parsed.data.password);
  });

  app.post('/auth/logout', async (req) => {
    const headers = toWebHeaders(req.headers);
    const user = await requireAuthUser(headers);
    const auth = headers.get('authorization') ?? '';
    await logoutToken(auth.startsWith('Bearer ') ? auth.slice(7).trim() : null, user);
    return { ok: true };
  });

  app.get('/auth/me', async (req) => ({ user: await requireAuthUser(toWebHeaders(req.headers)) }));

  app.get('/users', async (req) => {
    await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    return { users: listUsers() };
  });

  app.post('/users', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = createUserSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return reply.code(201).send({ user: await createTeamUser(actor, parsed.data) });
  });

  app.put<{ Params: { id: string } }>('/users/:id', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = updateUserSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return { user: await updateTeamUser(actor, req.params.id, parsed.data) };
  });

  app.get<{ Querystring: { q?: string } }>('/customers', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return { customers: listCustomers(req.query.q ?? '') };
  });

  app.post('/customers', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = customerSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return reply.code(201).send({ customer: await createCustomer(actor, parsed.data) });
  });

  app.put<{ Params: { id: string } }>('/customers/:id', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = customerSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return { customer: await updateCustomer(actor, req.params.id, parsed.data) };
  });

  app.delete<{ Params: { id: string } }>('/customers/:id', async (req) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    return { ok: true, id: await deleteCustomer(actor, req.params.id) };
  });

  app.get<{ Querystring: { q?: string } }>('/products', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return { products: listProducts(req.query.q ?? '') };
  });

  app.post('/products', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = productSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return reply.code(201).send({ product: await createProduct(actor, parsed.data) });
  });

  app.put<{ Params: { id: string } }>('/products/:id', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = productSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return { product: await updateProduct(actor, req.params.id, parsed.data) };
  });

  app.delete<{ Params: { id: string } }>('/products/:id', async (req) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    return { ok: true, id: await deleteProduct(actor, req.params.id) };
  });

  app.get<{ Querystring: { status?: string; q?: string } }>('/quotations', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return { quotations: listQuotations(req.query) };
  });

  app.get<{ Params: { id: string } }>('/quotations/:id', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return { quotation: getQuotationById(req.params.id) };
  });

  app.post('/quotations', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = quotationInputSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return reply.code(201).send({ quotation: await createQuotation(actor, parsed.data) });
  });

  app.put<{ Params: { id: string } }>('/quotations/:id', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = quotationInputSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return { quotation: await updateQuotation(actor, req.params.id, parsed.data) };
  });

  app.post<{ Params: { id: string } }>('/quotations/:id/submit', async (req) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    return { quotation: await submitQuotation(actor, req.params.id) };
  });

  app.post<{ Params: { id: string }; Body: { reason?: string } }>(
    '/quotations/:id/return-draft',
    async (req) => {
      const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
      return { quotation: await returnQuotationToDraft(actor, req.params.id, req.body?.reason) };
    },
  );

  app.post<{ Params: { id: string }; Body: { reason?: string } }>(
    '/quotations/:id/approve',
    async (req) => {
      const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
      return approveQuotationAndSnapshot(actor, req.params.id, req.body?.reason);
    },
  );

  app.post<{ Params: { id: string } }>('/quotations/:id/generate-pdf', async (req) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    return generateQuotationDocument(actor, req.params.id);
  });

  app.post<{ Params: { id: string } }>('/quotations/:id/accept', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = acceptQuotationSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return { quotation: await acceptQuotation(actor, req.params.id, parsed.data.evidence) };
  });

  app.post<{ Params: { id: string } }>('/quotations/:id/revise', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    return reply.code(201).send({ quotation: await reviseQuotation(actor, req.params.id) });
  });

  app.post('/images/upload', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = uploadImageSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: 'รูปแบบข้อมูลรูปภาพไม่ถูกต้อง' });
    return reply.code(201).send({ image: await uploadPrivateImage(actor, parsed.data) });
  });

  app.get<{ Params: { id: string } }>('/images/:id', async (req, reply) => {
    await requireAuthUser(toWebHeaders(req.headers));
    const { fileRecord, data } = await readPrivateImageById(req.params.id);
    reply
      .header('Content-Type', fileRecord.mimeType)
      .header('Content-Length', String(data.length))
      .header('Cache-Control', 'private, no-store, max-age=0')
      .header('Pragma', 'no-cache')
      .header('X-Content-Type-Options', 'nosniff')
      .header('Content-Disposition', 'inline')
      .send(data);
  });

  app.get('/dashboard', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return getDashboardSummary();
  });

  app.get<{ Querystring: { limit?: string; entityId?: string } }>('/audit-logs', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return {
      logs: listAuditLogs({
        limit: req.query.limit ? Number.parseInt(req.query.limit, 10) : 100,
        entityId: req.query.entityId ?? '',
      }),
    };
  });

  app.get('/settings', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return getAllSettings();
  });

  app.put('/settings/seller', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = sellerSettingsSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return {
      seller: await updateSellerProfile(actor, {
        ...parsed.data,
        logoImageId: parsed.data.logoImageId ?? null,
      }),
    };
  });

  app.put('/settings/commercial', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = commercialSettingsSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return { commercial: await updateCommercialSettings(actor, parsed.data) };
  });

  app.put('/settings/google-drive', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = googleDriveSettingsSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: 'ข้อมูลตั้งค่า Google Drive ไม่ถูกต้อง' });
    return { googleDrive: await updateGoogleDriveSettings(actor, parsed.data) };
  });

  app.put('/settings/ai-provider', async (req, reply) => {
    const actor = await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    const parsed = aiProviderSettingsSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return updateAiProviderSettings(actor, parsed.data);
  });

  app.get('/settings/ai-provider/status', async (req) => {
    await requireAuthUser(toWebHeaders(req.headers));
    return { status: getAiConnectionStatus() };
  });

  app.post('/settings/ai-provider/test', async (req) => {
    await requireRoleUser(toWebHeaders(req.headers), 'OWNER', 'ADMIN');
    return { status: await testAiConnection() };
  });

  app.post('/voice-quotation/transcribe', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = voiceTranscribeSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return transcribeVoiceInput(actor, parsed.data);
  });

  app.post('/voice-quotation/process', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = voiceProcessSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    const result = await processVoiceQuotation(actor, parsed.data);
    return reply.code(result.resultType === 'CREATED_DRAFT' ? 201 : 200).send(result);
  });

  app.post('/voice-quotation/confirm', async (req, reply) => {
    const actor = await requireAuthUser(toWebHeaders(req.headers));
    const parsed = voiceConfirmQuotationSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.issues[0]?.message });
    return reply.code(201).send({ quotation: await confirmVoiceQuotation(actor, parsed.data) });
  });

  const apiPort = Number.parseInt(process.env.API_PORT ?? '4000', 10);
  await app.listen({ port: apiPort, host: '0.0.0.0' });
}

startFastifyApi().catch((err) => {
  console.error('Fastify API failed to start:', err);
  process.exit(1);
});
