import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import OrderStatusTracker from '@/components/order-status-tracker';

export default function OrderPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-2xl">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="font-headline text-3xl mt-4">Order Confirmed!</CardTitle>
          <p className="text-muted-foreground">
            Thank you for your order. We've received it and are getting it ready.
          </p>
          <p className="text-sm text-muted-foreground pt-2">
            Order ID: <span className="font-mono">{params.id}</span>
          </p>
        </CardHeader>
        <CardContent>
          <OrderStatusTracker />
          <div className="text-center mt-8">
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
