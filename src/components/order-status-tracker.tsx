'use client';

import { useState, useEffect } from 'react';
import { Check, ChefHat, Bike, PartyPopper } from 'lucide-react';
import { cn } from '@/lib/utils';

const statuses = [
  { name: 'Preparing', icon: ChefHat },
  { name: 'On the way', icon: Bike },
  { name: 'Delivered', icon: PartyPopper },
];

export default function OrderStatusTracker() {
  const [currentStatus, setCurrentStatus] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStatus((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 5000); // Advances status every 5 seconds for demo

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 rounded-lg border bg-secondary/30">
        <h3 className="font-semibold mb-6 text-center text-lg">Live Order Tracking</h3>
        <div className="flex justify-between items-center relative max-w-md mx-auto">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-border -z-10">
                <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${(currentStatus / (statuses.length - 1)) * 100}%` }}
                />
            </div>

            {statuses.map((status, index) => {
                const isActive = index <= currentStatus;
                const isCurrent = index === currentStatus;

                return (
                    <div key={status.name} className="flex flex-col items-center gap-2 z-10">
                        <div
                            className={cn(
                                'h-12 w-12 rounded-full flex items-center justify-center transition-colors duration-500',
                                isActive ? 'bg-primary text-primary-foreground' : 'bg-background border-2',
                                isCurrent && 'animate-pulse'
                            )}
                        >
                            {index < currentStatus ? <Check className="w-6 h-6" /> : <status.icon className="w-6 h-6" />}
                        </div>
                        <p className={cn("text-sm font-medium", isActive ? "text-primary" : "text-muted-foreground")}>
                            {status.name}
                        </p>
                    </div>
                );
            })}
        </div>
    </div>
  );
}
