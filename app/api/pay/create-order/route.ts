import { NextResponse } from 'next/server';
import { razorpay } from '@/services/razorpay';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { plan, billingCycle } = body;

        const session = await auth();

        if (!session || !session.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const userId = session.user.id;

        // Verify user exists in DB (optional but good practice)
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        let amount = 0;
        if (plan === 'LAUNCH_PRO') {
            switch (billingCycle) {
                case 'monthly': amount = 2900; break;
                case 'quarterly': amount = 7900; break; // ~10% off
                case 'half-yearly': amount = 14900; break; // ~15% off
                case 'yearly': amount = 27900; break; // ~20% off
                default: return NextResponse.json({ error: 'Invalid billing cycle' }, { status: 400 });
            }
        } else if (plan === 'GALAXY_PRO_PLUS') {
            switch (billingCycle) {
                case 'monthly': amount = 7900; break;
                case 'quarterly': amount = 21900; break;
                case 'half-yearly': amount = 39900; break;
                case 'yearly': amount = 74900; break;
                default: return NextResponse.json({ error: 'Invalid billing cycle' }, { status: 400 });
            }
        } else {
            return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
        }

        const options = {
            amount: amount,
            currency: "INR",
            receipt: `rcpt_${userId.substring(0, 5)}_${Date.now()}`,
            payment_capture: 1,
            notes: {
                userId: userId,
                plan: plan,
                billingCycle: billingCycle
            }
        };

        const order = await razorpay.orders.create(options);

        return NextResponse.json({
            orderId: order.id,
            razorpayKeyId: process.env.RAZORPAY_KEY_ID,
            amount: amount,
            currency: "INR",
            plan: plan,
            billingCycle: billingCycle
        });

    } catch (error) {
        console.error("Error creating Razorpay order:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
