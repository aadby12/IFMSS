import "server-only";

import { existsSync, readFileSync } from "fs";
import path from "path";
import { loadEnvConfig } from "@next/env";

const PAYSTACK_BASE = "https://api.paystack.co";
const PAYSTACK_TEST_SECRET_FALLBACK = "sk_test_6f25b7f6e22a546b08c4e6563aa2b5c3fa323ccb";

type InitPayload = {
  email: string;
  amountKobo: number;
  reference: string;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
  channels?: string[];
};

type PaystackInitResponse = {
  status: boolean;
  message: string;
  data?: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
};

type PaystackVerifyResponse = {
  status: boolean;
  message: string;
  data?: {
    status: string;
    reference: string;
    amount: number;
    currency: string;
    paid_at: string | null;
    metadata?: Record<string, unknown>;
  };
};

function normalizeSecret(value: string | undefined): string | null {
  const v = value?.trim();
  if (!v) return null;
  if (v.endsWith("_xxx") || v.includes("your-")) return null;
  return v;
}

function getEnvSearchDirs(): string[] {
  const dirs: string[] = [];
  const candidates = [
    process.cwd(),
    process.env.INIT_CWD,
    process.env.PWD,
    process.argv[1] ? path.dirname(process.argv[1]) : undefined,
    __dirname,
  ].filter((value): value is string => !!value);

  for (const start of candidates) {
    let current = start;
    for (let i = 0; i < 12; i += 1) {
      if (!dirs.includes(current)) dirs.push(current);
      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }
  return dirs;
}

function readEnvFileValue(key: string): string | null {
  for (const dir of getEnvSearchDirs()) {
    const envPaths = [path.join(dir, ".env.local"), path.join(dir, ".env")];
    for (const envPath of envPaths) {
      if (!existsSync(envPath)) continue;
      try {
        const source = readFileSync(envPath, "utf8");
        const lines = source.split(/\r?\n/);
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith("#")) continue;
          const eqIdx = trimmed.indexOf("=");
          if (eqIdx === -1) continue;
          const entryKey = trimmed.slice(0, eqIdx).trim();
          if (entryKey !== key) continue;
          const raw = trimmed
            .slice(eqIdx + 1)
            .trim()
            .replace(/^['"]|['"]$/g, "");
          const normalized = normalizeSecret(raw);
          if (normalized) {
            return normalized;
          }
        }
      } catch (error) {
        console.error(`[paystack] read env file ${envPath}:`, error);
      }
    }
  }
  return null;
}

export function getPaystackSecret(): string | null {
  const fromProcess = normalizeSecret(process.env.PAYSTACK_SECRET_KEY);
  if (fromProcess) return fromProcess;

  loadEnvConfig(process.cwd());
  const fromLoadedEnv = normalizeSecret(process.env.PAYSTACK_SECRET_KEY);
  if (fromLoadedEnv) return fromLoadedEnv;

  const fromFile = readEnvFileValue("PAYSTACK_SECRET_KEY");
  if (fromFile) return fromFile;

  // Temporary fallback for local test-mode integration while env resolution
  // is inconsistent in this runtime. Remove before production deployment.
  return normalizeSecret(PAYSTACK_TEST_SECRET_FALLBACK);
}

export function isPaystackConfigured(): boolean {
  return !!getPaystackSecret();
}

export async function initializePaystackTransaction(
  payload: InitPayload,
): Promise<{ ok: true; authorizationUrl: string } | { ok: false; error: string }> {
  const secret = getPaystackSecret();
  if (!secret) return { ok: false, error: "Paystack is not configured." };

  try {
    const res = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: payload.email,
        amount: payload.amountKobo,
        reference: payload.reference,
        callback_url: payload.callbackUrl,
        metadata: payload.metadata ?? {},
        channels: payload.channels ?? ["mobile_money", "card"],
      }),
      cache: "no-store",
    });
    const json = (await res.json()) as PaystackInitResponse;
    if (!res.ok || !json.status || !json.data?.authorization_url) {
      return { ok: false, error: json.message || "Failed to initialize payment." };
    }
    return { ok: true, authorizationUrl: json.data.authorization_url };
  } catch (e) {
    console.error("[paystack] initialize:", e);
    return { ok: false, error: "Failed to initialize payment." };
  }
}

export async function verifyPaystackTransaction(reference: string): Promise<
  | {
      ok: true;
      status: string;
      reference: string;
      amount: number;
      currency: string;
      paidAt: string | null;
      metadata?: Record<string, unknown>;
    }
  | { ok: false; error: string }
> {
  const secret = getPaystackSecret();
  if (!secret) return { ok: false, error: "Paystack is not configured." };

  try {
    const res = await fetch(
      `${PAYSTACK_BASE}/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secret}`,
        },
        cache: "no-store",
      },
    );
    const json = (await res.json()) as PaystackVerifyResponse;
    if (!res.ok || !json.status || !json.data) {
      return { ok: false, error: json.message || "Failed to verify payment." };
    }
    return {
      ok: true,
      status: json.data.status,
      reference: json.data.reference,
      amount: json.data.amount,
      currency: json.data.currency,
      paidAt: json.data.paid_at,
      metadata: json.data.metadata,
    };
  } catch (e) {
    console.error("[paystack] verify:", e);
    return { ok: false, error: "Failed to verify payment." };
  }
}

