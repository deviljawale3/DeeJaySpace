import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadRazorpayScript } from '@/lib/razorpay-frontend';

import { User } from 'next-auth';

export function useRazorpayUpgrade() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const upgrade = async (user: User | undefined | null, plan: string, billingCycle: string) => {
        if (!user) {
            router.push(`/auth/login?plan=${plan}&billingCycle=${billingCycle}`);
            return;
        }

        setLoading(true);
        try {
            const res = await loadRazorpayScript();
            if (!res) {
                alert('Razorpay SDK failed to load. Are you online?');
                return;
            }

            // 1. Create Order
            const orderRes = await fetch('/api/pay/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    plan,
                    billingCycle
                })
            });
            const orderData = await orderRes.json();

            if (orderData.error) {
                alert(orderData.error);
                return;
            }

            // 2. Open Razorpay
            const options = {
                key: orderData.razorpayKeyId,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "DeeJaySpace",
                description: `Upgrade to ${plan.replace('_', ' ')}`,
                order_id: orderData.orderId,
                handler: async function (response: any) {
                    // 3. Verify Payment
                    const verifyRes = await fetch('/api/pay/verify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_signature: response.razorpay_signature,
                            plan: plan,
                            billingCycle: billingCycle
                        })
                    });
                    const verifyData = await verifyRes.json();

                    if (verifyData.success) {
                        alert('Payment Successful! Plan upgraded.');
                        // Update local user state
                        // const updatedUser = { ...user, plan: plan };
                        // localStorage.setItem('user', JSON.stringify(updatedUser));
                        // Force refresh or redirect
                        window.location.href = '/dashboard/billing';
                    } else {
                        alert('Payment verification failed.');
                    }
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                },
                theme: {
                    color: "#06b6d4"
                }
            };

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.open();

        } catch (err) {
            console.error(err);
            alert('Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return { upgrade, loading };
}
