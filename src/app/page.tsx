import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories, restaurants } from '@/lib/data';
import { Search, MapPin } from 'lucide-react';
import RestaurantCard from '@/components/restaurant-card';
import AiRecommendations from '@/components/ai-recommendations';

export default function Home() {
  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 py-8 md:py-12">
      <header className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-primary">
            Find Your Next Favorite Meal
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            From local gems to national favorites, we've got you covered.
          </p>
          <div className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Enter your delivery address"
                className="pl-10 h-12 text-base"
                defaultValue="New York, USA"
              />
            </div>
            <Button size="lg" className="h-12 text-base">
              <Search className="mr-2 h-5 w-5" />
              Find Food
            </Button>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-headline font-semibold mb-6">Explore Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant="outline"
              className="h-20 flex-col gap-2 rounded-lg"
            >
              <category.icon className="h-8 w-8 text-primary" />
              <span>{category.name}</span>
            </Button>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-headline font-semibold mb-6">Nearby Restaurants</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>
      
      <section className="container mx-auto px-4 md:px-6">
        <AiRecommendations />
      </section>
    </div>
  );
}
