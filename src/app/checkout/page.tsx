'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { CreditCard, Lock } from 'lucide-react';

export default function CheckoutPage() {
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    // Generate orderId only on the client-side to prevent hydration mismatch
    setOrderId(Math.random().toString(36).substr(2, 9));
  }, []);
  
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-2xl">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">Checkout</h1>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Payment Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h3 className="font-semibold">Delivery Details</h3>
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="address">Delivery Address</Label>
                    <Input id="address" placeholder="123 Main St, New York, NY" />
                </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Payment Method</h3>
             <div className="border rounded-lg p-4 flex justify-between items-center bg-secondary/50">
                <div className="flex items-center gap-3">
                    <CreditCard className="h-6 w-6 text-primary" />
                    <span className="font-semibold">Credit/Debit Card</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Lock className="h-3 w-3" />
                    <span>Secure</span>
                </div>
            </div>
            <div className="space-y-4 pt-4">
              <div className="space-y-1">
                <Label htmlFor="card-number">Card Number</Label>
                <Input id="card-number" placeholder="**** **** **** 1234" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1 col-span-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button asChild size="lg" className="w-full" disabled={!orderId}>
            {orderId ? (
              <Link href={`/orders/${orderId}`}>Pay $XX.XX</Link>
            ) : (
              <span>Loading...</span>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
