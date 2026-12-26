module.exports=[(()=>{"use strict";return["[project]/src/app/api/settings/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$identity$2f$auth$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/identity/auth.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$settings$2f$settings$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/settings/settings.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/http.ts [app-route] (ecmascript)");
;
;
;
async function GET(req) {
    try {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$identity$2f$auth$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireAuthUser"])(req.headers);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonOk"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$settings$2f$settings$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAllSettings"])());
    } catch (err) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handleServiceError"])(err);
    }
}
}),"[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AI_PROVIDER_DEFAULTS",
    ()=>AI_PROVIDER_DEFAULTS,
    "AI_PROVIDER_ENV_VARS",
    ()=>AI_PROVIDER_ENV_VARS,
    "extractJsonText",
    ()=>extractJsonText,
    "getProviderApiKey",
    ()=>getProviderApiKey,
    "normalizeSafeBaseUrl",
    ()=>normalizeSafeBaseUrl
]);
const AI_PROVIDER_ENV_VARS = {
    GEMINI: 'GEMINI_API_KEY',
    OPENAI: 'OPENAI_API_KEY',
    ANTHROPIC: 'ANTHROPIC_API_KEY',
    OPENAI_COMPATIBLE: 'CUSTOM_AI_API_KEY'
};
const AI_PROVIDER_DEFAULTS = {
    GEMINI: {
        extractionModel: 'gemini-helium',
        transcriptionModel: 'gemini-3.5-transcribe',
        baseUrl: '',
        transcriptionSupported: true
    },
    OPENAI: {
        extractionModel: 'gpt-4o-mini',
        transcriptionModel: 'whisper-1',
        baseUrl: 'https://api.openai.com/v1',
        transcriptionSupported: true
    },
    ANTHROPIC: {
        extractionModel: 'claude-sonnet-4-20250514',
        transcriptionModel: '',
        baseUrl: 'https://api.anthropic.com/v1',
        transcriptionSupported: false
    },
    OPENAI_COMPATIBLE: {
        extractionModel: 'llama-3.3-70b-versatile',
        transcriptionModel: 'whisper-large-v3-turbo',
        baseUrl: 'https://api.groq.com/openai/v1',
        transcriptionSupported: true
    }
};
function getProviderApiKey(provider) {
    const envName = AI_PROVIDER_ENV_VARS[provider];
    const val = process.env[envName]?.trim();
    return val ? val : null;
}
function normalizeSafeBaseUrl(rawUrl, fallback) {
    const candidate = (rawUrl ?? '').trim() || fallback;
    if (!candidate) {
        throw {
            status: 400,
            message: 'กรุณาระบุ Base URL สำหรับผู้ให้บริการ OpenAI-Compatible'
        };
    }
    let parsed;
    try {
        parsed = new URL(candidate);
    } catch  {
        throw {
            status: 400,
            message: 'รูปแบบ Base URL ไม่ถูกต้อง'
        };
    }
    const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLocal)) {
        throw {
            status: 400,
            message: 'Base URL ต้องขึ้นต้นด้วย https:// (อนุญาต http:// เฉพาะ localhost)'
        };
    }
    return candidate.replace(/\/+$/, '');
}
function extractJsonText(rawText) {
    const trimmed = rawText.trim();
    if (!trimmed) return '';
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenced && fenced[1]) return fenced[1].trim();
    return trimmed;
}
}),"[project]/src/modules/ai/ai-provider.registry.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clearCachedAiStatus",
    ()=>clearCachedAiStatus,
    "getActiveAiSettings",
    ()=>getActiveAiSettings,
    "getAiAdapter",
    ()=>getAiAdapter,
    "getAiConnectionStatus",
    ()=>getAiConnectionStatus,
    "testAiConnection",
    ()=>testAiConnection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/gemini.client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$openai$2d$compatible$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/openai-compatible.adapter.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$anthropic$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/anthropic.adapter.ts [app-route] (ecmascript)");
;
;
;
;
;
function createGeminiAdapter() {
    return {
        provider: 'GEMINI',
        transcriptionSupported: true,
        async transcribeAudio (params) {
            try {
                const audioAi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGeminiAudioClient"])();
                const interaction = await audioAi.interactions.create({
                    model: params.model,
                    input: [
                        {
                            type: 'audio',
                            data: params.audioBase64,
                            mime_type: params.mimeType
                        },
                        {
                            type: 'text',
                            text: params.prompt
                        }
                    ],
                    store: false
                });
                return (interaction.output_text ?? '').trim();
            } catch (err) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapGeminiError"])(err);
            }
        },
        async generateStructuredJson (params) {
            try {
                const ai = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGeminiClient"])();
                const interaction = await ai.interactions.create({
                    model: params.model,
                    input: params.userPrompt,
                    system_instruction: params.systemInstruction,
                    generation_config: {
                        thinking_level: 'low'
                    },
                    response_format: {
                        type: 'text',
                        mime_type: 'application/json',
                        schema: params.jsonSchema
                    },
                    store: false
                });
                return (interaction.output_text ?? '').trim();
            } catch (err) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapGeminiError"])(err);
            }
        },
        async testConnection (params) {
            try {
                const ai = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGeminiClient"])();
                await ai.interactions.create({
                    model: params.extractionModel,
                    input: 'Reply with OK',
                    generation_config: {
                        thinking_level: 'low'
                    },
                    store: false
                });
                return `เชื่อมต่อ Google Gemini (${params.extractionModel}) สำเร็จ`;
            } catch (err) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapGeminiError"])(err);
            }
        }
    };
}
function getActiveAiSettings() {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const cfg = db.settings.aiProvider;
    const defaults = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"][cfg.provider];
    return {
        ...cfg,
        extractionModel: cfg.extractionModel || defaults.extractionModel,
        transcriptionModel: cfg.transcriptionModel ?? defaults.transcriptionModel,
        baseUrl: cfg.baseUrl || defaults.baseUrl
    };
}
function getAiAdapter(settings) {
    const active = settings ?? getActiveAiSettings();
    switch(active.provider){
        case 'OPENAI':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$openai$2d$compatible$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createOpenAiCompatibleAdapter"])('OPENAI', active.baseUrl);
        case 'OPENAI_COMPATIBLE':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$openai$2d$compatible$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createOpenAiCompatibleAdapter"])('OPENAI_COMPATIBLE', active.baseUrl);
        case 'ANTHROPIC':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$anthropic$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createAnthropicAdapter"])(active.baseUrl);
        case 'GEMINI':
        default:
            return createGeminiAdapter();
    }
}
/**
 * In-memory cache of last live probe result so UI status badges stay instant without spamming paid APIs.
 */ const globalForAiStatus = globalThis;
function getAiConnectionStatus() {
    const settings = getActiveAiSettings();
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"][settings.provider];
    const configured = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])(settings.provider));
    const defaults = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"][settings.provider];
    const cached = globalForAiStatus.__autoQuoteLastAiStatus;
    if (cached && cached.provider === settings.provider && cached.extractionModel === settings.extractionModel && cached.configured === configured) {
        return cached;
    }
    return {
        connected: configured,
        configured,
        provider: settings.provider,
        extractionModel: settings.extractionModel,
        transcriptionModel: settings.transcriptionModel,
        envVarName,
        transcriptionSupported: defaults.transcriptionSupported,
        checkedAt: new Date().toISOString(),
        message: configured ? `พบ ${envVarName} บนเซิร์ฟเวอร์ (พร้อมใช้งาน)` : `ไม่พบ ${envVarName} บนเซิร์ฟเวอร์`
    };
}
async function testAiConnection() {
    const settings = getActiveAiSettings();
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"][settings.provider];
    const configured = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])(settings.provider));
    const defaults = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"][settings.provider];
    const checkedAt = new Date().toISOString();
    if (!configured) {
        const status = {
            connected: false,
            configured: false,
            provider: settings.provider,
            extractionModel: settings.extractionModel,
            transcriptionModel: settings.transcriptionModel,
            envVarName,
            transcriptionSupported: defaults.transcriptionSupported,
            checkedAt,
            message: `ไม่พบ ${envVarName} บนเซิร์ฟเวอร์ กรุณาตั้งค่า Environment Variable`
        };
        globalForAiStatus.__autoQuoteLastAiStatus = status;
        return status;
    }
    try {
        const adapter = getAiAdapter(settings);
        const msg = await adapter.testConnection({
            extractionModel: settings.extractionModel,
            baseUrl: settings.baseUrl
        });
        const status = {
            connected: true,
            configured: true,
            provider: settings.provider,
            extractionModel: settings.extractionModel,
            transcriptionModel: settings.transcriptionModel,
            envVarName,
            transcriptionSupported: defaults.transcriptionSupported,
            checkedAt,
            message: msg
        };
        globalForAiStatus.__autoQuoteLastAiStatus = status;
        return status;
    } catch (err) {
        const message = err && typeof err === 'object' && 'message' in err ? String(err.message) : 'เชื่อมต่อผู้ให้บริการ AI ไม่สำเร็จ';
        const status = {
            connected: false,
            configured: true,
            provider: settings.provider,
            extractionModel: settings.extractionModel,
            transcriptionModel: settings.transcriptionModel,
            envVarName,
            transcriptionSupported: defaults.transcriptionSupported,
            checkedAt,
            message
        };
        globalForAiStatus.__autoQuoteLastAiStatus = status;
        return status;
    }
}
function clearCachedAiStatus() {
    globalForAiStatus.__autoQuoteLastAiStatus = undefined;
}
}),"[project]/src/modules/ai/anthropic.adapter.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createAnthropicAdapter",
    ()=>createAnthropicAdapter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)");
;
function createAnthropicAdapter(configuredBaseUrl) {
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"].ANTHROPIC;
    const getKeyOrThrow = ()=>{
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])('ANTHROPIC');
        if (!key) {
            throw {
                status: 503,
                message: `ยังไม่ได้ตั้งค่า ${envVarName} บนเซิร์ฟเวอร์ กรุณาเพิ่มค่าใน Environment Variables หรือเปลี่ยนผู้ให้บริการในหน้าตั้งค่า`
            };
        }
        return key;
    };
    return {
        provider: 'ANTHROPIC',
        transcriptionSupported: false,
        async transcribeAudio () {
            throw {
                status: 400,
                message: 'ผู้ให้บริการ Anthropic ไม่รองรับการถอดความไฟล์เสียงโดยตรง กรุณาใช้โหมด Web Speech API หรือสลับผู้ให้บริการเป็น Google Gemini / OpenAI'
            };
        },
        async generateStructuredJson (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(configuredBaseUrl, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].ANTHROPIC.baseUrl);
            const res = await fetch(`${baseUrl}/messages`, {
                method: 'POST',
                headers: {
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: params.model,
                    max_tokens: 2048,
                    system: `${params.systemInstruction}\n\nตอบกลับเฉพาะ JSON เท่านั้นตาม Schema นี้:\n${JSON.stringify(params.jsonSchema)}`,
                    messages: [
                        {
                            role: 'user',
                            content: params.userPrompt
                        }
                    ]
                }),
                signal: AbortSignal.timeout(45_000)
            });
            if (!res.ok) {
                throw {
                    status: res.status === 401 || res.status === 403 ? res.status : 502,
                    message: `ไม่สามารถวิเคราะห์รายการผ่าน Anthropic (${params.model}) ได้ (${res.status})`
                };
            }
            const data = await res.json();
            const text = (data.content ?? []).filter((part)=>part.type === 'text' && part.text).map((part)=>part.text ?? '').join('');
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractJsonText"])(text);
        },
        async testConnection (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(params.baseUrl || configuredBaseUrl, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].ANTHROPIC.baseUrl);
            const res = await fetch(`${baseUrl}/messages`, {
                method: 'POST',
                headers: {
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: params.extractionModel,
                    max_tokens: 8,
                    messages: [
                        {
                            role: 'user',
                            content: 'ping'
                        }
                    ]
                }),
                signal: AbortSignal.timeout(12_000)
            });
            if (!res.ok) {
                if (res.status === 401 || res.status === 403) {
                    throw {
                        status: res.status,
                        message: `คีย์ ${envVarName} ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (${res.status})`
                    };
                }
                throw {
                    status: 502,
                    message: `เชื่อมต่อ Anthropic ไม่สำเร็จ (${res.status})`
                };
            }
            return `เชื่อมต่อ Anthropic (${params.extractionModel}) สำเร็จ`;
        }
    };
}
}),"[project]/src/modules/ai/gemini.client.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GEMINI_EXTRACTION_MODEL",
    ()=>GEMINI_EXTRACTION_MODEL,
    "GEMINI_TRANSCRIBE_MODEL",
    ()=>GEMINI_TRANSCRIBE_MODEL,
    "getGeminiAudioClient",
    ()=>getGeminiAudioClient,
    "getGeminiClient",
    ()=>getGeminiClient,
    "mapGeminiError",
    ()=>mapGeminiError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/genai/dist/node/index.mjs [app-route] (ecmascript)");
;
/**
 * Shared server-side Gemini SDK adapter (Modular Monolith shared AI infrastructure).
 * Never import this module from client components.
 */ const globalForGemini = globalThis;
const GEMINI_EXTRACTION_MODEL = 'gemini-helium';
const GEMINI_TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';
function getApiKey() {
    const key = process.env.GEMINI_API_KEY?.trim();
    if (!key) {
        throw {
            status: 503,
            message: 'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตรวจสอบค่าคีย์ใน Settings > Secrets หรือเลือกใช้โหมด Web Speech API บนเบราว์เซอร์'
        };
    }
    return key;
}
function getGeminiClient() {
    const apiKey = getApiKey();
    if (!globalForGemini.__autoQuoteGeminiAi) {
        globalForGemini.__autoQuoteGeminiAi = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            apiKey,
            httpOptions: {
                headers: {
                    'User-Agent': 'aistudio-build'
                }
            }
        });
    }
    return globalForGemini.__autoQuoteGeminiAi;
}
function getGeminiAudioClient() {
    const apiKey = getApiKey();
    if (!globalForGemini.__autoQuoteGeminiAudioAi) {
        globalForGemini.__autoQuoteGeminiAudioAi = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            apiKey,
            apiVersion: 'v1beta',
            httpOptions: {
                headers: {
                    'User-Agent': 'aistudio-build'
                }
            }
        });
    }
    return globalForGemini.__autoQuoteGeminiAudioAi;
}
function mapGeminiError(err) {
    if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
        const rawStatus = Number(err.status);
        const rawMsg = String(err.message || '');
        // Preserve structured domain errors thrown by our own guards (e.g., 503 missing key)
        if (rawStatus === 503 || rawStatus === 400 || rawStatus === 413) {
            if (rawMsg.includes('API_KEY_INVALID') || rawMsg.toLowerCase().includes('api key')) {
                return {
                    status: 401,
                    message: 'คีย์ Gemini API ไม่ถูกต้อง กรุณาตรวจสอบค่าใน Settings > Secrets'
                };
            }
            if (/^[\u0E00-\u0E7F]/.test(rawMsg)) {
                return {
                    status: rawStatus,
                    message: rawMsg
                };
            }
        }
        if (rawStatus === 403 || rawMsg.includes('PERMISSION_DENIED')) {
            return {
                status: 403,
                message: 'ไม่สามารถเข้าถึงบริการ Gemini API ได้ กรุณาตรวจสอบสิทธิ์ API Key ใน Settings > Secrets'
            };
        }
        if (rawStatus === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
            return {
                status: 429,
                message: 'เกินขีดจำกัดการใช้งาน Gemini API ชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้ง'
            };
        }
        if (rawStatus === 404 || rawMsg.includes('NOT_FOUND')) {
            return {
                status: 502,
                message: 'ไม่พบโมเดล AI ที่ระบุบนปลายทาง API กรุณาตรวจสอบเวอร์ชัน SDK หรือการตั้งค่า'
            };
        }
    }
    return {
        status: 502,
        message: 'ไม่สามารถประมวลผลคำสั่งเสียงผ่าน Gemini API ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง'
    };
}
}),"[project]/src/modules/ai/openai-compatible.adapter.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createOpenAiCompatibleAdapter",
    ()=>createOpenAiCompatibleAdapter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)");
;
function mimeToExt(mimeType) {
    if (mimeType.includes('wav')) return 'wav';
    if (mimeType.includes('mp3') || mimeType.includes('mpeg')) return 'mp3';
    if (mimeType.includes('mp4') || mimeType.includes('m4a')) return 'm4a';
    if (mimeType.includes('ogg')) return 'ogg';
    if (mimeType.includes('flac')) return 'flac';
    return 'webm';
}
function createOpenAiCompatibleAdapter(provider, configuredBaseUrl) {
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"][provider];
    const fallbackBase = provider === 'OPENAI_COMPATIBLE' ? process.env.CUSTOM_AI_BASE_URL?.trim() || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].OPENAI_COMPATIBLE.baseUrl : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].OPENAI.baseUrl;
    const getKeyOrThrow = ()=>{
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])(provider);
        if (!key) {
            throw {
                status: 503,
                message: `ยังไม่ได้ตั้งค่า ${envVarName} บนเซิร์ฟเวอร์ กรุณาเพิ่มค่าใน Environment Variables หรือเปลี่ยนผู้ให้บริการในหน้าตั้งค่า`
            };
        }
        return key;
    };
    return {
        provider,
        transcriptionSupported: true,
        async transcribeAudio (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(configuredBaseUrl, fallbackBase);
            const buffer = Buffer.from(params.audioBase64, 'base64');
            const ext = mimeToExt(params.mimeType);
            const formData = new FormData();
            formData.append('file', new Blob([
                buffer
            ], {
                type: params.mimeType
            }), `voice-command.${ext}`);
            formData.append('model', params.model);
            formData.append('language', 'th');
            formData.append('prompt', params.prompt);
            const res = await fetch(`${baseUrl}/audio/transcriptions`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`
                },
                body: formData,
                signal: AbortSignal.timeout(45_000)
            });
            if (!res.ok) {
                const errBody = await res.text().catch(()=>'');
                throw {
                    status: res.status === 401 || res.status === 403 ? res.status : 502,
                    message: `ไม่สามารถถอดความเสียงผ่าน ${provider} ได้ (${res.status})${errBody ? '' : ''}`
                };
            }
            const data = await res.json();
            return (data.text ?? '').trim();
        },
        async generateStructuredJson (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(configuredBaseUrl, fallbackBase);
            const res = await fetch(`${baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: params.model,
                    response_format: {
                        type: 'json_object'
                    },
                    messages: [
                        {
                            role: 'system',
                            content: `${params.systemInstruction}\n\nJSON Schema ที่ต้องตอบกลับ:\n${JSON.stringify(params.jsonSchema)}`
                        },
                        {
                            role: 'user',
                            content: params.userPrompt
                        }
                    ]
                }),
                signal: AbortSignal.timeout(45_000)
            });
            if (!res.ok) {
                throw {
                    status: res.status === 401 || res.status === 403 ? res.status : 502,
                    message: `ไม่สามารถวิเคราะห์รายการผ่าน ${provider} (${params.model}) ได้ (${res.status})`
                };
            }
            const data = await res.json();
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractJsonText"])(data.choices?.[0]?.message?.content ?? '');
        },
        async testConnection (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(params.baseUrl || configuredBaseUrl, fallbackBase);
            const res = await fetch(`${baseUrl}/models`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${apiKey}`
                },
                signal: AbortSignal.timeout(12_000)
            });
            if (!res.ok) {
                if (res.status === 401 || res.status === 403) {
                    throw {
                        status: res.status,
                        message: `คีย์ ${envVarName} ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (${res.status})`
                    };
                }
                // Fallback lightweight probe for endpoints that do not expose GET /models
                const pingRes = await fetch(`${baseUrl}/chat/completions`, {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        model: params.extractionModel,
                        messages: [
                            {
                                role: 'user',
                                content: 'ping'
                            }
                        ],
                        max_tokens: 4
                    }),
                    signal: AbortSignal.timeout(12_000)
                });
                if (!pingRes.ok) {
                    throw {
                        status: pingRes.status === 401 || pingRes.status === 403 ? pingRes.status : 502,
                        message: `เชื่อมต่อ ${provider} ไม่สำเร็จ (${pingRes.status})`
                    };
                }
            }
            return `เชื่อมต่อ ${provider} (${params.extractionModel}) สำเร็จ`;
        }
    };
}
}),"[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "appendAuditLog",
    ()=>appendAuditLog,
    "diffFields",
    ()=>diffFields,
    "listAuditLogs",
    ()=>listAuditLogs
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
;
;
function appendAuditLog(db, params) {
    const entry = {
        id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
        actorId: params.actor.id,
        actorName: params.actor.name,
        actorRole: params.actor.role,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        entityLabel: params.entityLabel,
        statusBefore: params.statusBefore ?? null,
        statusAfter: params.statusAfter ?? null,
        reason: params.reason ?? null,
        changes: params.changes ?? null,
        createdAt: new Date().toISOString()
    };
    db.auditLogs.unshift(entry);
    if (db.auditLogs.length > 1000) {
        db.auditLogs.length = 1000;
    }
    return entry;
}
function diffFields(before, after, keys) {
    const changes = {};
    for (const key of keys){
        if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
            changes[String(key)] = {
                before: before[key],
                after: after[key]
            };
        }
    }
    return Object.keys(changes).length > 0 ? changes : null;
}
function listAuditLogs(params) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const limit = Math.min(Math.max(params.limit ?? 100, 1), 300);
    const logs = params.entityId ? db.auditLogs.filter((l)=>l.entityId === params.entityId) : db.auditLogs;
    return logs.slice(0, limit);
}
}),"[project]/src/modules/config/env.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "serverEnv",
    ()=>serverEnv
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
const parsePositiveInt = (raw, fallback)=>{
    if (!raw) return fallback;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};
const serverEnv = {
    port: parsePositiveInt(process.env.PORT, 3000),
    nodeEnv: ("TURBOPACK compile-time value", "development") ?? 'development',
    isProd: ("TURBOPACK compile-time value", "development") === 'production',
    dataDir: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(process.cwd(), 'data'),
    privateStorageDir: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(process.cwd(), 'storage_private'),
    maxUploadBytes: parsePositiveInt(process.env.MAX_UPLOAD_BYTES, 5 * 1024 * 1024),
    sessionTtlMs: 12 * 60 * 60 * 1000,
    allowedOrigin: (process.env.ALLOWED_ORIGIN ?? process.env.FRONTEND_URL ?? '').trim(),
    googleDrive: {
        hasClientId: Boolean(process.env.GOOGLE_CLIENT_ID),
        hasClientSecret: Boolean(process.env.GOOGLE_CLIENT_SECRET),
        hasRedirectUri: Boolean(process.env.GOOGLE_REDIRECT_URI),
        hasTokenEncryptionKey: Boolean(process.env.GOOGLE_TOKEN_ENCRYPTION_KEY),
        defaultFolderId: (process.env.GOOGLE_DRIVE_FOLDER_ID ?? '').trim()
    }
};
}),"[project]/src/modules/google-drive/google-drive.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getGoogleDriveEnvStatus",
    ()=>getGoogleDriveEnvStatus,
    "getGoogleDriveSettings",
    ()=>getGoogleDriveSettings,
    "updateGoogleDriveSettings",
    ()=>updateGoogleDriveSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
;
;
;
function getGoogleDriveEnvStatus() {
    return {
        googleClientIdConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasClientId,
        googleClientSecretConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasClientSecret,
        googleRedirectUriConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasRedirectUri,
        googleTokenEncryptionConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasTokenEncryptionKey
    };
}
function getGoogleDriveSettings() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])().settings.googleDrive;
}
async function updateGoogleDriveSettings(actor, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const before = {
            ...db.settings.googleDrive
        };
        db.settings.googleDrive = {
            ...data,
            updatedAt: new Date().toISOString(),
            updatedBy: actor.name
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'GOOGLE_DRIVE_FOLDER_UPDATED',
            entityType: 'SETTINGS',
            entityId: 'google-drive',
            entityLabel: data.folderName || data.folderId,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, db.settings.googleDrive, [
                'mode',
                'driveType',
                'folderId',
                'folderName',
                'pickerConfigured',
                'enforcePrivateOnly'
            ])
        });
        return db.settings.googleDrive;
    });
}
}),"[project]/src/modules/identity/auth.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authenticateToken",
    ()=>authenticateToken,
    "createSession",
    ()=>createSession,
    "createTeamUser",
    ()=>createTeamUser,
    "getAuthStatus",
    ()=>getAuthStatus,
    "hashPassword",
    ()=>hashPassword,
    "listUsers",
    ()=>listUsers,
    "loginWithPassword",
    ()=>loginWithPassword,
    "logoutToken",
    ()=>logoutToken,
    "requireAuthUser",
    ()=>requireAuthUser,
    "requireRoleUser",
    ()=>requireRoleUser,
    "revokeSession",
    ()=>revokeSession,
    "revokeUserSessions",
    ()=>revokeUserSessions,
    "sanitizeUser",
    ()=>sanitizeUser,
    "setupFirstOwner",
    ()=>setupFirstOwner,
    "updateTeamUser",
    ()=>updateTeamUser,
    "verifyPassword",
    ()=>verifyPassword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/http.ts [app-route] (ecmascript)");
;
;
;
;
;
const getSessions = ()=>{
    if (!globalThis._autoQuoteSessions) {
        globalThis._autoQuoteSessions = new Map();
    }
    return globalThis._autoQuoteSessions;
};
const hashToken = (token)=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(token).digest('hex');
function hashPassword(password) {
    const salt = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomBytes(16).toString('hex');
    const derived = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
    const [salt, keyHex] = storedHash.split(':');
    if (!salt || !keyHex) return false;
    try {
        const expected = Buffer.from(keyHex, 'hex');
        const actual = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].scryptSync(password, salt, expected.length);
        if (expected.length !== actual.length) return false;
        return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].timingSafeEqual(expected, actual);
    } catch  {
        return false;
    }
}
function sanitizeUser(user) {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        title: user.title,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
    };
}
function createSession(userId) {
    const token = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomBytes(32).toString('base64url');
    const tokenHash = hashToken(token);
    const expiresAt = Date.now() + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].sessionTtlMs;
    getSessions().set(tokenHash, {
        userId,
        tokenHash,
        expiresAt
    });
    return {
        token,
        expiresAt: new Date(expiresAt).toISOString()
    };
}
function revokeSession(token) {
    getSessions().delete(hashToken(token));
}
function revokeUserSessions(userId) {
    const sessions = getSessions();
    for (const [key, sess] of sessions.entries()){
        if (sess.userId === userId) sessions.delete(key);
    }
}
function authenticateToken(rawToken) {
    if (!rawToken) return null;
    const sessions = getSessions();
    const tokenHash = hashToken(rawToken);
    const session = sessions.get(tokenHash);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
        sessions.delete(tokenHash);
        return null;
    }
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const user = db.users.find((u)=>u.id === session.userId && u.isActive);
    if (!user) {
        sessions.delete(tokenHash);
        return null;
    }
    return sanitizeUser(user);
}
function requireAuthUser(headers) {
    const user = authenticateToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBearerTokenFromHeaders"])(headers));
    if (!user) {
        throw {
            status: 401,
            message: 'กรุณาเข้าสู่ระบบก่อนใช้งาน (Unauthorized)'
        };
    }
    return user;
}
function requireRoleUser(headers, ...allowedRoles) {
    const user = requireAuthUser(headers);
    if (!allowedRoles.includes(user.role)) {
        throw {
            status: 403,
            message: 'คุณไม่มีสิทธิ์ดำเนินการนี้ (Forbidden)'
        };
    }
    return user;
}
function getAuthStatus() {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    return {
        needsSetup: db.users.length === 0,
        companyNameTh: db.settings.seller.companyNameTh,
        companyNameEn: db.settings.seller.companyNameEn
    };
}
async function setupFirstOwner(data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        if (db.users.length > 0) {
            throw {
                status: 409,
                message: 'ระบบตั้งค่าบัญชีผู้ดูแลหลักเรียบร้อยแล้ว กรุณาเข้าสู่ระบบ'
            };
        }
        const now = new Date().toISOString();
        const user = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            email: data.email.toLowerCase(),
            name: data.name,
            role: 'OWNER',
            title: data.title,
            passwordHash: hashPassword(data.password),
            isActive: true,
            createdAt: now,
            updatedAt: now
        };
        db.users.push(user);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor: {
                id: user.id,
                name: user.name,
                role: user.role
            },
            action: 'OWNER_ACCOUNT_CLAIMED',
            entityType: 'USER',
            entityId: user.id,
            entityLabel: user.email,
            statusAfter: 'ACTIVE',
            reason: 'ลงทะเบียนผู้ดูแลหลักคนแรกของระบบ'
        });
        const session = createSession(user.id);
        return {
            user: sanitizeUser(user),
            token: session.token,
            expiresAt: session.expiresAt
        };
    });
}
async function loginWithPassword(emailInput, password) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const email = emailInput.toLowerCase();
    const user = db.users.find((u)=>u.email === email);
    if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
        throw {
            status: 401,
            message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง หรือบัญชีถูกระงับการใช้งาน'
        };
    }
    const session = createSession(user.id);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((mutableDb)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(mutableDb, {
            actor: {
                id: user.id,
                name: user.name,
                role: user.role
            },
            action: 'USER_LOGIN',
            entityType: 'SESSION',
            entityId: user.id,
            entityLabel: user.email,
            statusAfter: 'AUTHENTICATED'
        });
    });
    return {
        user: sanitizeUser(user),
        token: session.token,
        expiresAt: session.expiresAt
    };
}
async function logoutToken(token, actor) {
    if (token) revokeSession(token);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'USER_LOGOUT',
            entityType: 'SESSION',
            entityId: actor.id,
            entityLabel: actor.email
        });
    });
}
function listUsers() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])().users.map(sanitizeUser);
}
async function createTeamUser(actor, data) {
    if (data.role === 'OWNER' && actor.role !== 'OWNER') {
        throw {
            status: 403,
            message: 'เฉพาะ OWNER เท่านั้นที่สามารถเพิ่มบัญชี OWNER ได้'
        };
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const email = data.email.toLowerCase();
        if (db.users.some((u)=>u.email === email)) {
            throw {
                status: 409,
                message: 'อีเมลนี้มีอยู่ในระบบแล้ว'
            };
        }
        const now = new Date().toISOString();
        const user = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            email,
            name: data.name,
            role: data.role,
            title: data.title,
            passwordHash: hashPassword(data.password),
            isActive: true,
            createdAt: now,
            updatedAt: now
        };
        db.users.push(user);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'USER_CREATED',
            entityType: 'USER',
            entityId: user.id,
            entityLabel: `${user.name} (${user.email})`,
            statusAfter: user.role
        });
        return sanitizeUser(user);
    });
}
async function updateTeamUser(actor, targetId, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.users.find((u)=>u.id === targetId);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบผู้ใช้งานที่ระบุ'
        };
        if (target.role === 'OWNER' && actor.role !== 'OWNER') {
            throw {
                status: 403,
                message: 'เฉพาะ OWNER เท่านั้นที่แก้ไขสิทธิ์ OWNER ได้'
            };
        }
        if (data.role === 'OWNER' && actor.role !== 'OWNER') {
            throw {
                status: 403,
                message: 'เฉพาะ OWNER เท่านั้นที่แต่งตั้ง OWNER ได้'
            };
        }
        if (target.id === actor.id && data.isActive === false) {
            throw {
                status: 400,
                message: 'ไม่สามารถระงับบัญชีของตัวเองได้'
            };
        }
        const beforeRole = target.role;
        if (data.name !== undefined) target.name = data.name;
        if (data.role !== undefined) target.role = data.role;
        if (data.title !== undefined) target.title = data.title;
        if (data.isActive !== undefined) {
            target.isActive = data.isActive;
            if (!data.isActive) revokeUserSessions(target.id);
        }
        if (data.newPassword) {
            target.passwordHash = hashPassword(data.newPassword);
            revokeUserSessions(target.id);
        }
        target.updatedAt = new Date().toISOString();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'USER_UPDATED',
            entityType: 'USER',
            entityId: target.id,
            entityLabel: `${target.name} (${target.email})`,
            statusBefore: beforeRole,
            statusAfter: `${target.role}${target.isActive ? '' : ' (DISABLED)'}`
        });
        return sanitizeUser(target);
    });
}
}),"[project]/src/modules/quotation/pricing.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "calculateQuotationTotals",
    ()=>calculateQuotationTotals,
    "numberToThaiBahtText",
    ()=>numberToThaiBahtText,
    "toDecimalString",
    ()=>toDecimalString
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/decimal.js/decimal.mjs [app-route] (ecmascript)");
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].set({
    precision: 28,
    rounding: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP
});
const toDecimalString = (val, places = 2)=>val.toDecimalPlaces(places, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP).toFixed(places);
function numberToThaiBahtText(amountStr) {
    const dec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](amountStr).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
    if (dec.isNegative()) return `ลบ${numberToThaiBahtText(dec.abs().toFixed(2))}`;
    if (dec.isZero()) return 'ศูนย์บาทถ้วน';
    const digitText = [
        'ศูนย์',
        'หนึ่ง',
        'สอง',
        'สาม',
        'สี่',
        'ห้า',
        'หก',
        'เจ็ด',
        'แปด',
        'เก้า'
    ];
    const unitText = [
        '',
        'สิบ',
        'ร้อย',
        'พัน',
        'หมื่น',
        'แสน',
        'ล้าน'
    ];
    const readIntegerGroup = (nStr)=>{
        const clean = nStr.replace(/^0+/, '');
        if (!clean) return '';
        let result = '';
        const len = clean.length;
        if (len > 6) {
            const high = clean.slice(0, len - 6);
            const low = clean.slice(len - 6);
            return `${readIntegerGroup(high)}ล้าน${readIntegerGroup(low)}`;
        }
        for(let i = 0; i < len; i += 1){
            const digit = Number.parseInt(clean[i], 10);
            const pos = len - i - 1;
            if (digit === 0) continue;
            if (pos === 0 && digit === 1 && len > 1) {
                result += 'เอ็ด';
            } else if (pos === 1 && digit === 2) {
                result += 'ยี่สิบ';
            } else if (pos === 1 && digit === 1) {
                result += 'สิบ';
            } else {
                result += digitText[digit] + unitText[pos];
            }
        }
        return result;
    };
    const [intPart, fracPart = '00'] = dec.toFixed(2).split('.');
    const bahtText = readIntegerGroup(intPart);
    const satangText = readIntegerGroup(fracPart);
    if (Number.parseInt(fracPart, 10) === 0) {
        return `${bahtText || 'ศูนย์'}บาทถ้วน`;
    }
    return `${bahtText || 'ศูนย์'}บาท${satangText}สตางค์`;
}
function calculateQuotationTotals(params) {
    const precision = params.roundingPrecision ?? 2;
    const taxRateDec = params.taxMode === 'EXEMPT' ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](params.taxRate).clamp(0, 100);
    let subtotalDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
    let itemDiscountTotalDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
    const computedItems = params.items.map((raw)=>{
        const qtyDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.qty);
        if (!qtyDec.isFinite() || qtyDec.lte(0)) {
            throw new Error(`จำนวนสินค้า "${raw.nameSnapshot}" ต้องมากกว่า 0`);
        }
        const unitPriceDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.unitPrice);
        if (!unitPriceDec.isFinite() || unitPriceDec.lt(0)) {
            throw new Error(`ราคาต่อหน่วยของ "${raw.nameSnapshot}" ต้องไม่ติดลบ`);
        }
        const discPctDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.discountPercent ?? 0).clamp(0, 100);
        const lineSubtotal = qtyDec.mul(unitPriceDec).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        const lineDiscount = lineSubtotal.mul(discPctDec).div(100).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        const lineTotal = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, lineSubtotal.minus(lineDiscount));
        subtotalDec = subtotalDec.plus(lineSubtotal);
        itemDiscountTotalDec = itemDiscountTotalDec.plus(lineDiscount);
        return {
            id: raw.id || params.generateId(),
            productId: raw.productId ?? null,
            skuSnapshot: raw.skuSnapshot.trim(),
            nameSnapshot: raw.nameSnapshot.trim(),
            descriptionSnapshot: (raw.descriptionSnapshot ?? '').trim(),
            unitSnapshot: raw.unitSnapshot.trim(),
            qty: qtyDec.toDecimalPlaces(4, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP).toString(),
            unitPrice: toDecimalString(unitPriceDec, precision),
            discountPercent: toDecimalString(discPctDec, 2),
            discountAmount: toDecimalString(lineDiscount, precision),
            lineSubtotal: toDecimalString(lineSubtotal, precision),
            lineTotal: toDecimalString(lineTotal, precision),
            imageId: raw.imageId ?? null
        };
    });
    const netAfterItemDiscount = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, subtotalDec.minus(itemDiscountTotalDec));
    const billPctDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](params.billDiscountPercent ?? 0).clamp(0, 100);
    const fixedBillDiscDec = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](params.billDiscountAmount ?? 0));
    let billDiscountDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
    if (billPctDec.gt(0)) {
        billDiscountDec = netAfterItemDiscount.mul(billPctDec).div(100).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
    } else if (fixedBillDiscDec.gt(0)) {
        billDiscountDec = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].min(netAfterItemDiscount, fixedBillDiscDec).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
    }
    const netAfterAllDiscounts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, netAfterItemDiscount.minus(billDiscountDec));
    let totalBeforeTaxDec;
    let taxAmountDec;
    let grandTotalDec;
    if (params.taxMode === 'EXEMPT' || taxRateDec.isZero()) {
        totalBeforeTaxDec = netAfterAllDiscounts;
        taxAmountDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
        grandTotalDec = netAfterAllDiscounts;
    } else if (params.taxMode === 'INCLUDED') {
        const divisor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](1).plus(taxRateDec.div(100));
        totalBeforeTaxDec = netAfterAllDiscounts.div(divisor).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        taxAmountDec = netAfterAllDiscounts.minus(totalBeforeTaxDec).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        grandTotalDec = netAfterAllDiscounts;
    } else {
        totalBeforeTaxDec = netAfterAllDiscounts;
        taxAmountDec = totalBeforeTaxDec.mul(taxRateDec).div(100).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        grandTotalDec = totalBeforeTaxDec.plus(taxAmountDec);
    }
    const grandTotalStr = toDecimalString(grandTotalDec, precision);
    return {
        items: computedItems,
        subtotal: toDecimalString(subtotalDec, precision),
        itemDiscountTotal: toDecimalString(itemDiscountTotalDec, precision),
        billDiscountPercent: toDecimalString(billPctDec, 2),
        billDiscountAmount: toDecimalString(billDiscountDec, precision),
        totalBeforeTax: toDecimalString(totalBeforeTaxDec, precision),
        taxAmount: toDecimalString(taxAmountDec, precision),
        grandTotal: grandTotalStr,
        grandTotalThaiText: params.currency === 'THB' ? numberToThaiBahtText(grandTotalStr) : ''
    };
}
}),"[project]/src/modules/settings/settings.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getAllSettings",
    ()=>getAllSettings,
    "updateAiProviderSettings",
    ()=>updateAiProviderSettings,
    "updateCommercialSettings",
    ()=>updateCommercialSettings,
    "updateSellerProfile",
    ()=>updateSellerProfile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$google$2d$drive$2f$google$2d$drive$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/google-drive/google-drive.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.registry.ts [app-route] (ecmascript)");
;
;
;
;
function getAllSettings() {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    return {
        seller: db.settings.seller,
        commercial: db.settings.commercial,
        googleDrive: db.settings.googleDrive,
        aiProvider: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getActiveAiSettings"])(),
        aiConnectionStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAiConnectionStatus"])(),
        envStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$google$2d$drive$2f$google$2d$drive$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGoogleDriveEnvStatus"])()
    };
}
async function updateSellerProfile(actor, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const before = {
            ...db.settings.seller
        };
        db.settings.seller = {
            ...db.settings.seller,
            ...data,
            logoImageId: data.logoImageId !== undefined ? data.logoImageId : db.settings.seller.logoImageId
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'SELLER_SETTINGS_UPDATED',
            entityType: 'SETTINGS',
            entityId: 'seller',
            entityLabel: db.settings.seller.companyNameTh,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, db.settings.seller, [
                'companyNameTh',
                'taxId',
                'branch',
                'address',
                'phone',
                'email',
                'bankAccountNumber',
                'logoImageId'
            ])
        });
        return db.settings.seller;
    });
}
async function updateCommercialSettings(actor, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const before = {
            ...db.settings.commercial
        };
        db.settings.commercial = {
            ...db.settings.commercial,
            ...data,
            numberPrefix: data.numberPrefix.toUpperCase()
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'COMMERCIAL_SETTINGS_UPDATED',
            entityType: 'SETTINGS',
            entityId: 'commercial',
            entityLabel: `${db.settings.commercial.defaultCurrency} / VAT ${db.settings.commercial.defaultTaxRate}%`,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, db.settings.commercial, [
                'defaultCurrency',
                'defaultTaxMode',
                'defaultTaxRate',
                'defaultValidityDays',
                'numberPrefix'
            ])
        });
        return db.settings.commercial;
    });
}
async function updateAiProviderSettings(actor, data) {
    const updated = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const before = {
            ...db.settings.aiProvider
        };
        const next = {
            provider: data.provider,
            extractionModel: data.extractionModel.trim(),
            transcriptionModel: data.transcriptionModel.trim(),
            baseUrl: data.baseUrl.trim(),
            updatedAt: new Date().toISOString(),
            updatedBy: actor.name
        };
        db.settings.aiProvider = next;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'AI_PROVIDER_SETTINGS_UPDATED',
            entityType: 'SETTINGS',
            entityId: 'ai-provider',
            entityLabel: `${next.provider} · ${next.extractionModel}`,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, next, [
                'provider',
                'extractionModel',
                'transcriptionModel',
                'baseUrl'
            ])
        });
        return next;
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clearCachedAiStatus"])();
    return {
        aiProvider: updated,
        aiConnectionStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAiConnectionStatus"])()
    };
}
}),"[project]/src/modules/shared/http.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getBearerTokenFromHeaders",
    ()=>getBearerTokenFromHeaders,
    "handleServiceError",
    ()=>handleServiceError,
    "jsonError",
    ()=>jsonError,
    "jsonOk",
    ()=>jsonOk
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
function jsonOk(data, status = 200) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data, {
        status,
        headers: {
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'no-store'
        }
    });
}
function jsonError(error, status = 400) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error
    }, {
        status,
        headers: {
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'no-store'
        }
    });
}
function getBearerTokenFromHeaders(headers) {
    const authHeader = headers.get('authorization') ?? '';
    if (!authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice('Bearer '.length).trim();
    return token || null;
}
function handleServiceError(err, fallback = 'เกิดข้อผิดพลาดภายในระบบ') {
    if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
        const status = Number(err.status) || 400;
        const message = String(err.message) || fallback;
        return jsonError(message, status);
    }
    console.error('API route error:', err);
    return jsonError(fallback, 500);
}
}),"[project]/src/modules/shared/seed.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_AI_PROVIDER",
    ()=>DEFAULT_AI_PROVIDER,
    "DEFAULT_COMMERCIAL",
    ()=>DEFAULT_COMMERCIAL,
    "DEFAULT_GOOGLE_DRIVE",
    ()=>DEFAULT_GOOGLE_DRIVE,
    "DEFAULT_SELLER",
    ()=>DEFAULT_SELLER,
    "createInitialSeedData",
    ()=>createInitialSeedData
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/quotation/pricing.ts [app-route] (ecmascript)");
;
;
;
const DEFAULT_SELLER = {
    companyNameTh: 'บริษัท นอร์ธเทค โซลูชั่นส์ จำกัด',
    companyNameEn: 'Northtech Solutions Co., Ltd.',
    taxId: '0105568012345',
    branch: 'สำนักงานใหญ่ (00000)',
    address: '88/19 อาคารสาทร สแควร์ ชั้น 14 ถนนสาทรเหนือ แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500',
    phone: '02-104-8890',
    email: 'sales@northtech-solutions.co.th',
    website: 'www.northtech-solutions.co.th',
    bankName: 'ธนาคารกสิกรไทย (KBANK)',
    bankBranch: 'สาขาสาทร สแควร์',
    bankAccountName: 'บจก. นอร์ธเทค โซลูชั่นส์',
    bankAccountNumber: '084-2-91542-8',
    signatoryName: 'ธนากร วรวัฒนกุล',
    signatoryTitle: 'กรรมการผู้จัดการ / ผู้มีอำนาจลงนาม',
    logoImageId: null
};
const DEFAULT_COMMERCIAL = {
    defaultCurrency: 'THB',
    defaultTaxMode: 'EXCLUDED',
    defaultTaxRate: '7.00',
    defaultValidityDays: 30,
    defaultPaymentTerms: 'มัดจำ 30% เมื่อยืนยันใบสั่งซื้อ และชำระส่วนที่เหลือ 70% เครดิต 30 วันหลังส่งมอบ',
    defaultDeliveryTerms: 'จัดส่งและติดตั้งภายใน 7–14 วันทำการ นับจากวันที่ได้รับใบสั่งซื้อและชำระมัดจำ',
    defaultRemarks: 'ราคานี้ยังไม่รวมค่าขนส่งต่างจังหวัด (หากมี) และการรับประกันสินค้าเป็นไปตามเงื่อนไขผู้ผลิต 1 ปีเต็ม',
    numberPrefix: 'QT',
    roundingPrecision: 2,
    exchangeRates: {
        THB: '1.0000',
        USD: '34.5000',
        EUR: '37.2500',
        JPY: '0.2300'
    }
};
const DEFAULT_GOOGLE_DRIVE = {
    mode: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasClientId && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasClientSecret ? 'GOOGLE_DRIVE_PRIVATE' : 'PRIVATE_LOCAL_ADAPTER',
    driveType: 'SHARED_DRIVE',
    folderId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.defaultFolderId || '1A_PrivateQuotationAssets_FolderRef',
    folderName: 'AutoQuote-Private-Storage',
    connectedEmail: '',
    pickerConfigured: true,
    enforcePrivateOnly: true,
    updatedAt: new Date().toISOString(),
    updatedBy: 'System Default'
};
const DEFAULT_AI_PROVIDER = {
    provider: 'GEMINI',
    extractionModel: 'gemini-helium',
    transcriptionModel: 'gemini-3.5-transcribe',
    baseUrl: '',
    updatedAt: new Date().toISOString(),
    updatedBy: 'System Default'
};
const sha256Json = (obj)=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(JSON.stringify(obj)).digest('hex');
function createInitialSeedData() {
    const now = new Date('2026-12-26T02:00:00.000Z').toISOString();
    const makeId = ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID();
    const customers = [
        {
            id: 'cust-siam-mfg',
            code: 'CUS-0001',
            name: 'บริษัท สยาม แมนูแฟคเจอริ่ง จำกัด (มหาชน)',
            contactName: 'คุณพิมพ์ชนก อัครเดช',
            email: 'pimchanok@siam-mfg.co.th',
            phone: '02-689-4100',
            address: '215 นิคมอุตสาหกรรมบางปู ซอย 5 ต.แพรกษา อ.เมืองสมุทรปราการ จ.สมุทรปราการ 10280',
            taxId: '0107542000189',
            branch: 'สำนักงานใหญ่',
            notes: 'ลูกค้ากลุ่มโรงงาน วางบิลทุกวันที่ 25 ของเดือน',
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'cust-bangkok-logistic',
            code: 'CUS-0002',
            name: 'บริษัท บางกอก โลจิสติกส์ แอนด์ แวร์เฮาส์ จำกัด',
            contactName: 'คุณวิชัย ศิริพงษ์',
            email: 'wichai@bkk-logistics.co.th',
            phone: '02-312-9055',
            address: '99/4 ถ.บางนา-ตราด กม.19 ต.บางโฉลง อ.บางพลี จ.สมุทรปราการ 10540',
            taxId: '0115561004521',
            branch: 'สำนักงานใหญ่',
            notes: 'ต้องการใบเสนอราคาแยกหมวดอุปกรณ์และค่าติดตั้ง',
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'cust-andaman-hotel',
            code: 'CUS-0003',
            name: 'บริษัท อันดามัน รีสอร์ท กรุ๊ป จำกัด',
            contactName: 'คุณณัฐธิดา จันทรา',
            email: 'procurement@andamanresort.co.th',
            phone: '076-340-112',
            address: '142 ถ.ทวีวงศ์ ต.ป่าตอง อ.กะทู้ จ.ภูเก็ต 83150',
            taxId: '0835559008712',
            branch: 'สาขาที่ 00001 (ป่าตอง)',
            notes: 'ประสานงานทีมจัดซื้อก่อนส่งเอกสารตัวจริง',
            createdAt: now,
            updatedAt: now
        }
    ];
    const products = [
        {
            id: 'prod-srv-r750',
            sku: 'NT-SRV-201',
            name: 'ชุดเซิร์ฟเวอร์องค์กร Rack 2U Enterprise',
            description: 'Dual Xeon Silver 16-Core, RAM 64GB ECC, NVMe RAID1 1.92TBx2, Redundant PSU 800W',
            unit: 'ชุด',
            unitPrice: '148500.00',
            category: 'โครงสร้างพื้นฐาน IT',
            imageId: null,
            iconKey: 'server',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-sw-48p',
            sku: 'NT-NET-108',
            name: 'Managed Switch L3 48-Port PoE+ (10G Uplink)',
            description: 'พอร์ต Gigabit PoE+ 48 ช่อง พร้อม 4x SFP+ 10Gbps, รับประกันฮาร์ดแวร์ 3 ปี',
            unit: 'เครื่อง',
            unitPrice: '32900.00',
            category: 'ระบบเครือข่าย',
            imageId: null,
            iconKey: 'network',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-ups-6kva',
            sku: 'NT-PWR-305',
            name: 'เครื่องสำรองไฟฟ้า Online UPS 6kVA / 5.4kW',
            description: 'True Online Double Conversion พร้อม SNMP Card สำหรับแจ้งเตือนผ่านเครือข่าย',
            unit: 'เครื่อง',
            unitPrice: '45000.00',
            category: 'ระบบไฟฟ้าสำรอง',
            imageId: null,
            iconKey: 'power',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-ap-wifi6',
            sku: 'NT-WLS-042',
            name: 'Industrial Access Point Wi-Fi 6 AX3000',
            description: 'มาตรฐานกันฝุ่นกันน้ำ IP67 รองรับคลื่น 2.4/5GHz เหมาะสำหรับคลังสินค้าและโรงงาน',
            unit: 'จุด',
            unitPrice: '9800.00',
            category: 'ระบบเครือข่าย',
            imageId: null,
            iconKey: 'wifi',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-svc-install',
            sku: 'NT-SVC-001',
            name: 'บริการติดตั้ง ทดสอบระบบ และอบรมผู้ใช้งาน',
            description: 'ทีมวิศวกรเข้าติดตั้งหน้างาน เดินสาย จัด Rack ตั้งค่า VLAN และส่งมอบคู่มือ',
            unit: 'งาน',
            unitPrice: '28000.00',
            category: 'บริการวิชาชีพ',
            imageId: null,
            iconKey: 'service',
            isActive: true,
            createdAt: now,
            updatedAt: now
        }
    ];
    const calc1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: [
            {
                productId: products[0].id,
                skuSnapshot: products[0].sku,
                nameSnapshot: products[0].name,
                descriptionSnapshot: products[0].description,
                unitSnapshot: products[0].unit,
                qty: 1,
                unitPrice: products[0].unitPrice,
                discountPercent: 5
            },
            {
                productId: products[2].id,
                skuSnapshot: products[2].sku,
                nameSnapshot: products[2].name,
                descriptionSnapshot: products[2].description,
                unitSnapshot: products[2].unit,
                qty: 1,
                unitPrice: products[2].unitPrice,
                discountPercent: 0
            },
            {
                productId: products[4].id,
                skuSnapshot: products[4].sku,
                nameSnapshot: products[4].name,
                descriptionSnapshot: products[4].description,
                unitSnapshot: products[4].unit,
                qty: 1,
                unitPrice: products[4].unitPrice,
                discountPercent: 0
            }
        ],
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        billDiscountPercent: 0,
        currency: 'THB',
        generateId: makeId
    });
    const q1Id = 'qt-seed-0001';
    const rev1Id = 'rev-seed-0001';
    const doc1Id = 'doc-seed-0001';
    const snapshot1 = {
        quotationId: q1Id,
        quotationNumber: 'QT2026120001',
        revisionNo: 1,
        issueDate: '2026-12-20',
        validUntil: '2027-01-19',
        currency: 'THB',
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        seller: DEFAULT_SELLER,
        customer: {
            id: customers[0].id,
            code: customers[0].code,
            name: customers[0].name,
            contactName: customers[0].contactName,
            email: customers[0].email,
            phone: customers[0].phone,
            address: customers[0].address,
            taxId: customers[0].taxId,
            branch: customers[0].branch
        },
        items: calc1.items,
        subtotal: calc1.subtotal,
        itemDiscountTotal: calc1.itemDiscountTotal,
        billDiscountPercent: calc1.billDiscountPercent,
        billDiscountAmount: calc1.billDiscountAmount,
        totalBeforeTax: calc1.totalBeforeTax,
        taxAmount: calc1.taxAmount,
        grandTotal: calc1.grandTotal,
        grandTotalThaiText: calc1.grandTotalThaiText,
        paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
        deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
        remarks: DEFAULT_COMMERCIAL.defaultRemarks,
        approvedById: 'system-seed',
        approvedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
        approvedAt: '2026-12-20T09:15:00.000Z'
    };
    const checksum1 = sha256Json(snapshot1);
    const revisions = [
        {
            id: rev1Id,
            quotationId: q1Id,
            revisionNo: 1,
            status: 'APPROVED',
            snapshot: snapshot1,
            snapshotChecksum: checksum1,
            approvedById: 'system-seed',
            approvedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            approvedAt: '2026-12-20T09:15:00.000Z',
            acceptedAt: null,
            acceptanceEvidence: null,
            reason: 'อนุมัติเอกสารตัวอย่างเริ่มต้น'
        }
    ];
    const documents = [
        {
            id: doc1Id,
            quotationId: q1Id,
            revisionId: rev1Id,
            revisionNo: 1,
            fileName: 'QT2026120001_Rev1.pdf',
            mimeType: 'application/pdf',
            checksum: checksum1,
            storageProvider: 'PRIVATE_LOCAL',
            storageKey: 'snapshot:rev-seed-0001',
            generatedById: 'system-seed',
            generatedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            generatedAt: '2026-12-20T09:15:10.000Z'
        }
    ];
    const calc2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: [
            {
                productId: products[1].id,
                skuSnapshot: products[1].sku,
                nameSnapshot: products[1].name,
                descriptionSnapshot: products[1].description,
                unitSnapshot: products[1].unit,
                qty: 2,
                unitPrice: products[1].unitPrice,
                discountPercent: 3
            },
            {
                productId: products[3].id,
                skuSnapshot: products[3].sku,
                nameSnapshot: products[3].name,
                descriptionSnapshot: products[3].description,
                unitSnapshot: products[3].unit,
                qty: 12,
                unitPrice: products[3].unitPrice,
                discountPercent: 5
            },
            {
                productId: products[4].id,
                skuSnapshot: products[4].sku,
                nameSnapshot: products[4].name,
                descriptionSnapshot: products[4].description,
                unitSnapshot: products[4].unit,
                qty: 1,
                unitPrice: products[4].unitPrice,
                discountPercent: 0
            }
        ],
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        billDiscountPercent: 2,
        currency: 'THB',
        generateId: makeId
    });
    const calc3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: [
            {
                productId: products[3].id,
                skuSnapshot: products[3].sku,
                nameSnapshot: products[3].name,
                descriptionSnapshot: products[3].description,
                unitSnapshot: products[3].unit,
                qty: 8,
                unitPrice: products[3].unitPrice,
                discountPercent: 0
            }
        ],
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        billDiscountPercent: 0,
        currency: 'THB',
        generateId: makeId
    });
    const quotations = [
        {
            id: q1Id,
            number: 'QT2026120001',
            revisionNo: 1,
            parentQuotationId: null,
            customerId: customers[0].id,
            status: 'GENERATED',
            currency: 'THB',
            taxMode: 'EXCLUDED',
            taxRate: '7.00',
            billDiscountPercent: calc1.billDiscountPercent,
            billDiscountAmount: calc1.billDiscountAmount,
            subtotal: calc1.subtotal,
            itemDiscountTotal: calc1.itemDiscountTotal,
            totalBeforeTax: calc1.totalBeforeTax,
            taxAmount: calc1.taxAmount,
            grandTotal: calc1.grandTotal,
            issueDate: '2026-12-20',
            validUntil: '2027-01-19',
            paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
            deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
            remarks: DEFAULT_COMMERCIAL.defaultRemarks,
            referencePo: 'PR-SMF-2026-089',
            items: calc1.items,
            latestRevisionId: rev1Id,
            latestDocumentId: doc1Id,
            acceptedAt: null,
            acceptanceEvidence: null,
            failureReason: null,
            createdById: 'system-seed',
            createdByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            submittedAt: '2026-12-20T09:00:00.000Z',
            approvedById: 'system-seed',
            approvedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            approvedAt: '2026-12-20T09:15:00.000Z',
            createdAt: '2026-12-20T08:40:00.000Z',
            updatedAt: '2026-12-20T09:15:10.000Z'
        },
        {
            id: 'qt-seed-0002',
            number: 'QT2026120002',
            revisionNo: 1,
            parentQuotationId: null,
            customerId: customers[1].id,
            status: 'PENDING_REVIEW',
            currency: 'THB',
            taxMode: 'EXCLUDED',
            taxRate: '7.00',
            billDiscountPercent: calc2.billDiscountPercent,
            billDiscountAmount: calc2.billDiscountAmount,
            subtotal: calc2.subtotal,
            itemDiscountTotal: calc2.itemDiscountTotal,
            totalBeforeTax: calc2.totalBeforeTax,
            taxAmount: calc2.taxAmount,
            grandTotal: calc2.grandTotal,
            issueDate: '2026-12-24',
            validUntil: '2027-01-23',
            paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
            deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
            remarks: 'รวมอุปกรณ์ติดตั้งในอาคารคลังสินค้า A และ B',
            referencePo: 'RFQ-BKKL-441',
            items: calc2.items,
            latestRevisionId: null,
            latestDocumentId: null,
            acceptedAt: null,
            acceptanceEvidence: null,
            failureReason: null,
            createdById: 'system-seed',
            createdByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            submittedAt: '2026-12-24T10:30:00.000Z',
            approvedById: null,
            approvedByName: null,
            approvedAt: null,
            createdAt: '2026-12-24T09:45:00.000Z',
            updatedAt: '2026-12-24T10:30:00.000Z'
        },
        {
            id: 'qt-seed-0003',
            number: 'QT2026120003',
            revisionNo: 1,
            parentQuotationId: null,
            customerId: customers[2].id,
            status: 'DRAFT',
            currency: 'THB',
            taxMode: 'EXCLUDED',
            taxRate: '7.00',
            billDiscountPercent: calc3.billDiscountPercent,
            billDiscountAmount: calc3.billDiscountAmount,
            subtotal: calc3.subtotal,
            itemDiscountTotal: calc3.itemDiscountTotal,
            totalBeforeTax: calc3.totalBeforeTax,
            taxAmount: calc3.taxAmount,
            grandTotal: calc3.grandTotal,
            issueDate: '2026-12-26',
            validUntil: '2027-01-25',
            paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
            deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
            remarks: 'รอทีมวิศวกรยืนยันจำนวนจุดติดตั้งเพิ่มเติมบริเวณสระว่ายน้ำ',
            referencePo: '',
            items: calc3.items,
            latestRevisionId: null,
            latestDocumentId: null,
            acceptedAt: null,
            acceptanceEvidence: null,
            failureReason: null,
            createdById: 'system-seed',
            createdByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            submittedAt: null,
            approvedById: null,
            approvedByName: null,
            approvedAt: null,
            createdAt: '2026-12-26T01:30:00.000Z',
            updatedAt: '2026-12-26T01:30:00.000Z'
        }
    ];
    const auditLogs = [
        {
            id: makeId(),
            actorId: 'system-seed',
            actorName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            actorRole: 'OWNER',
            action: 'SYSTEM_SEEDED',
            entityType: 'SYSTEM',
            entityId: 'bootstrap',
            entityLabel: 'ตั้งค่าข้อมูลเริ่มต้น บริษัท นอร์ธเทค โซลูชั่นส์ จำกัด (THB / VAT 7%)',
            statusBefore: null,
            statusAfter: 'READY',
            reason: 'สร้างข้อมูลบริษัทผู้ขาย สกุลเงินบาท อัตราภาษี 7% และเอกสารตัวอย่าง',
            changes: null,
            createdAt: now
        },
        {
            id: makeId(),
            actorId: 'system-seed',
            actorName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            actorRole: 'OWNER',
            action: 'QUOTATION_APPROVED_SNAPSHOT',
            entityType: 'QUOTATION',
            entityId: q1Id,
            entityLabel: 'QT2026120001 (Rev.1)',
            statusBefore: 'PENDING_REVIEW',
            statusAfter: 'APPROVED',
            reason: 'ยืนยันรายละเอียดและสร้าง Immutable Snapshot',
            changes: null,
            createdAt: '2026-12-20T09:15:00.000Z'
        },
        {
            id: makeId(),
            actorId: 'system-seed',
            actorName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            actorRole: 'OWNER',
            action: 'DOCUMENT_GENERATED',
            entityType: 'QUOTATION_DOCUMENT',
            entityId: doc1Id,
            entityLabel: 'QT2026120001_Rev1.pdf',
            statusBefore: 'APPROVED',
            statusAfter: 'GENERATED',
            reason: 'สร้างไฟล์เอกสารจาก Immutable Approved Snapshot',
            changes: null,
            createdAt: '2026-12-20T09:15:10.000Z'
        }
    ];
    return {
        version: 1,
        users: [],
        customers,
        products,
        files: [],
        quotations,
        revisions,
        documents,
        sequences: [
            {
                periodYYYYMM: '202612',
                lastNumber: 3
            }
        ],
        auditLogs,
        settings: {
            seller: DEFAULT_SELLER,
            commercial: DEFAULT_COMMERCIAL,
            googleDrive: DEFAULT_GOOGLE_DRIVE,
            aiProvider: DEFAULT_AI_PROVIDER
        }
    };
}
}),"[project]/src/modules/shared/store.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "loadDb",
    ()=>loadDb,
    "nextCustomerCode",
    ()=>nextCustomerCode,
    "nextQuotationNumber",
    ()=>nextQuotationNumber,
    "withDbTransaction",
    ()=>withDbTransaction
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/seed.ts [app-route] (ecmascript)");
;
;
;
;
const DB_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].dataDir, 'quotation-db.json');
function ensureDirs() {
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].dataDir)) {
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].mkdirSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].dataDir, {
            recursive: true
        });
    }
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].privateStorageDir)) {
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].mkdirSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].privateStorageDir, {
            recursive: true
        });
    }
}
function loadDb() {
    if (globalThis._autoQuoteDbCache) return globalThis._autoQuoteDbCache;
    ensureDirs();
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(DB_FILE)) {
        try {
            const raw = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].readFileSync(DB_FILE, 'utf8');
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object' && Array.isArray(parsed.quotations)) {
                if (!parsed.settings.aiProvider) {
                    parsed.settings.aiProvider = {
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_AI_PROVIDER"]
                    };
                }
                globalThis._autoQuoteDbCache = parsed;
                return parsed;
            }
        } catch (err) {
            console.error('Failed to load DB snapshot, reinitializing:', err);
        }
    }
    const initial = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createInitialSeedData"])();
    persistSync(initial);
    globalThis._autoQuoteDbCache = initial;
    return initial;
}
function persistSync(data) {
    ensureDirs();
    const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
    __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
    __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].renameSync(tmpFile, DB_FILE);
}
async function withDbTransaction(mutator) {
    const prev = globalThis._autoQuoteWriteQueue ?? Promise.resolve();
    let release;
    globalThis._autoQuoteWriteQueue = new Promise((resolve)=>{
        release = resolve;
    });
    await prev;
    try {
        const db = loadDb();
        const result = await mutator(db);
        persistSync(db);
        return result;
    } finally{
        release();
    }
}
function nextQuotationNumber(db, issueDate) {
    const prefix = (db.settings.commercial.numberPrefix || 'QT').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'QT';
    const periodMatch = /^(\d{4})-(\d{2})/.exec(issueDate);
    const now = new Date();
    const periodYYYYMM = periodMatch ? `${periodMatch[1]}${periodMatch[2]}` : `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    let seq = db.sequences.find((s)=>s.periodYYYYMM === periodYYYYMM);
    if (!seq) {
        seq = {
            periodYYYYMM,
            lastNumber: 0
        };
        db.sequences.push(seq);
    }
    seq.lastNumber += 1;
    return `${prefix}${periodYYYYMM}${String(seq.lastNumber).padStart(4, '0')}`;
}
function nextCustomerCode(db) {
    const maxNum = db.customers.reduce((max, c)=>{
        const m = /^CUS-(\d+)$/.exec(c.code);
        const val = m ? Number.parseInt(m[1], 10) : 0;
        return val > max ? val : max;
    }, 0);
    return `CUS-${String(maxNum + 1).padStart(4, '0')}`;
}
})]})(),"[externals]/buffer [external] (buffer, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),"[externals]/child_process [external] (child_process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/events [external] (events, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/fs/promises [external] (fs/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),"[externals]/http [external] (http, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),"[externals]/https [external] (https, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),"[externals]/net [external] (net, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[externals]/node:fs [external] (node:fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/node:stream/promises [external] (node:stream/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream/promises", () => require("node:stream/promises"));

module.exports = mod;
}),"[externals]/os [external] (os, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),"[externals]/process [external] (process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),"[externals]/querystring [external] (querystring, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/tls [external] (tls, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),"[externals]/url [external] (url, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ty8mkphojxhx._.js.map