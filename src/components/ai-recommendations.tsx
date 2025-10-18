'use client';

import { useState } from 'react';
import { Sparkles, Loader2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { recommendRestaurants } from '@/ai/flows/recommend-restaurants';
import Link from 'next/link';
import { restaurants } from '@/lib/data';

const pastOrders = ['Pizza Palace', 'Burger Barn'];

export default function AiRecommendations() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setLoading(true);
    setError(null);
    setRecommendations([]);
    try {
      const result = await recommendRestaurants({
        userId: 'user-123',
        pastOrderHistory: pastOrders,
      });
      setRecommendations(result.recommendedRestaurants);
    } catch (e) {
      console.error(e);
      setError('Sorry, we couldn\'t fetch recommendations at this time.');
    } finally {
      setLoading(false);
    }
  };

  const getRestaurantId = (name: string) => {
    return restaurants.find(r => r.name.toLowerCase() === name.toLowerCase())?.id;
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline text-2xl md:text-3xl">For You</CardTitle>
        </div>
        <CardDescription>Get AI-powered restaurant recommendations based on your order history.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-start gap-4">
          <div>
            <p className="text-sm font-semibold">Your recent orders include:</p>
            <p className="text-sm text-muted-foreground">{pastOrders.join(', ')}</p>
          </div>
          <Button onClick={handleGetRecommendations} disabled={loading}>
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Get Recommendations
          </Button>

          {error && <p className="text-destructive text-sm">{error}</p>}
          
          {recommendations.length > 0 && (
            <div className="mt-4 w-full">
              <h4 className="font-semibold mb-2">Here are some suggestions you might like:</h4>
              <ul className="space-y-2">
                {recommendations.map((rec, index) => {
                  const restaurantId = getRestaurantId(rec);
                  const content = (
                    <li key={index} className="flex items-center gap-2 p-3 rounded-md bg-background border transition-colors hover:bg-secondary">
                      <Heart className="h-4 w-4 text-primary" />
                      <span className="font-medium">{rec}</span>
                    </li>
                  );

                  return restaurantId ? (
                    <Link href={`/restaurants/${restaurantId}`} key={index}>
                      {content}
                    </Link>
                  ) : (
                    content
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
