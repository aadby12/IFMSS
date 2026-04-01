import { createHmac } from "crypto";
import { type NextRequest, NextResponse } from "next/server";
import { verifyPaystackPaymentAction } from "@/actions/checkout";
import { getPaystackSecret } from "@/lib/payments/paystack";

export async function POST(request: NextRequest) {
  const secret = getPaystackSecret();
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Paystack not configured" }, { status: 500 });
  }

  const raw = await request.text();
  const sig = request.headers.get("x-paystack-signature") ?? "";
  const hash = createHmac("sha512", secret).update(raw).digest("hex");
  if (!sig || sig !== hash) {
    return NextResponse.json({ ok: false, error: "Invalid signature" }, { status: 401 });
  }

  try {
    const event = JSON.parse(raw) as {
      event?: string;
      data?: { reference?: string };
    };
    if (event.event === "charge.success" && event.data?.reference) {
      await verifyPaystackPaymentAction(event.data.reference);
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[paystack-webhook] parse:", e);
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}

