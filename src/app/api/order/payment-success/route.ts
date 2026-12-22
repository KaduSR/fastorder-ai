import { NextResponse } from "next/server";
import Stripe from "stripe";

import { db } from "@/lib/prisma";

export const runtime = "nodejs";

export const POST = async (request: Request) => {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET_KEY;

  if (!stripeSecretKey || !webhookSecret) {
    return NextResponse.json(
      { error: "Integração de pagamento indisponível: configure as credenciais do Stripe." },
      { status: 503 },
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Assinatura Stripe ausente." }, { status: 400 });
  }

  const stripe = new Stripe(stripeSecretKey, {
    apiVersion: "2025-02-24.acacia",
  });

  let event: Stripe.Event;
  try {
    const payload = await request.text();
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Assinatura Stripe inválida." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    if (!session.metadata?.orderId) {
      return NextResponse.json({ error: "Pedido não identificado." }, { status: 400 });
    }

    await db.order.update({
      where: {
        id: Number(session.metadata.orderId),
      },
      data: {
        status: "IN_PREPARATION",
      },
    });
  }

  return NextResponse.json({ received: true });
};
