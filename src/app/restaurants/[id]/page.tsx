import { restaurants } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, Clock, Utensils } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import MenuItemCard from '@/components/menu-item-card';

export default function RestaurantPage({ params }: { params: { id: string } }) {
  const restaurant = restaurants.find((r) => r.id === params.id);

  if (!restaurant) {
    notFound();
  }

  // Group menu items for display
  const appetizers = restaurant.menu.slice(0, 1);
  const mainCourses = restaurant.menu.slice(1);


  return (
    <div className="bg-background">
      <header className="relative h-64 md:h-80 w-full">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
          data-ai-hint={restaurant.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 absolute bottom-0 pb-8">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white">
            {restaurant.name}
          </h1>
          <div className="flex items-center gap-6 mt-2 text-gray-200">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-accent" />
              <span>{restaurant.rating.toFixed(1)} Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{restaurant.deliveryTime} min delivery</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {restaurant.categories.map((category) => (
              <Badge key={category} variant="secondary" className="bg-white/20 text-white border-0">
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-12">
        <h2 className="text-3xl font-headline font-semibold mb-8 flex items-center gap-3">
          <Utensils className="w-8 h-8 text-primary" />
          Menu
        </h2>

        <div className="space-y-12">
            {appetizers.length > 0 && (
                <div>
                    <h3 className="text-2xl font-headline font-semibold mb-6 border-b-2 border-primary pb-2">Appetizers</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {appetizers.map((item) => (
                            <MenuItemCard key={item.id} item={item} />
                        ))}
                    </div>
                </div>
            )}
            
            {mainCourses.length > 0 && (
                <div>
                    <h3 className="text-2xl font-headline font-semibold mb-6 border-b-2 border-primary pb-2">Main Courses</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {mainCourses.map((item) => (
                            <MenuItemCard key={item.id} item={item} />
                        ))}
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
