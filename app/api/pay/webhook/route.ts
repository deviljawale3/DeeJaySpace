import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const bodyText = await request.text();
        const signature = request.headers.get('x-razorpay-signature');
        const secret = process.env.RAZORPAY_KEY_SECRET;

        if (!secret) {
            console.error("RAZORPAY_KEY_SECRET is not set");
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        if (!signature) {
            return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
        }

        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(bodyText)
            .digest('hex');

        if (expectedSignature !== signature) {
            return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
        }

        const event = JSON.parse(bodyText);

        if (event.event === 'payment.captured' || event.event === 'order.paid') {
            const payment = event.payload.payment.entity;
            const order = event.payload.order ? event.payload.order.entity : null;

            // Notes are usually on the order, but also copied to payment if set on order creation
            const notes = payment.notes || (order ? order.notes : {});

            const userId = notes.userId;
            const plan = notes.plan;
            const billingCycle = notes.billingCycle;

            if (userId && plan) {
                // Update User Plan
                await prisma.user.update({
                    where: { id: userId },
                    data: { plan: plan }
                });

                // Record Billing Event
                await prisma.billingEvent.create({
                    data: {
                        userId: userId,
                        plan: plan,
                        amount: payment.amount,
                        currency: payment.currency,
                        billingCycle: billingCycle || 'monthly',
                        paymentProvider: 'RAZORPAY',
                        status: 'paid',
                        razorpayOrderId: payment.order_id,
                        razorpayPaymentId: payment.id
                    }
                });

                console.log(`[Razorpay Webhook] Updated user ${userId} to plan ${plan}`);
            } else {
                console.warn("[Razorpay Webhook] Missing userId or plan in notes", notes);
            }
        }

        return NextResponse.json({ status: 'ok' });
    } catch (error) {
        console.error("Razorpay Webhook Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
