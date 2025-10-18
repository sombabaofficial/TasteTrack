
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories, restaurants } from '@/lib/data';
import { Search, Frown } from 'lucide-react';
import RestaurantCard from '@/components/restaurant-card';
import AiRecommendations from '@/components/ai-recommendations';
import type { Restaurant } from '@/lib/types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Restaurant[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
        setSearchResults([]);
        setHasSearched(false);
        return;
    }

    const lowerCaseQuery = searchQuery.toLowerCase();
    const results = restaurants.filter((restaurant) => {
      const nameMatch = restaurant.name.toLowerCase().includes(lowerCaseQuery);
      const categoryMatch = restaurant.categories.some(cat => cat.toLowerCase().includes(lowerCaseQuery));
      const menuMatch = restaurant.menu.some(item => item.name.toLowerCase().includes(lowerCaseQuery));
      return nameMatch || categoryMatch || menuMatch;
    });

    setSearchResults(results);
    setHasSearched(true);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  const restaurantsToDisplay = hasSearched ? searchResults : restaurants;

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
          <div className="mt-8 max-w-lg mx-auto flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search restaurants, cuisines, or dishes..."
                className="pl-10 h-12 text-base w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <Button size="lg" className="h-12 text-base" onClick={handleSearch}>
              Search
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
              onClick={() => {
                setSearchQuery(category.name);
                handleSearch(); // Trigger search immediately
              }}
            >
              <category.icon className="h-8 w-8 text-primary" />
              <span>{category.name}</span>
            </Button>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-headline font-semibold mb-6">
          {hasSearched ? 'Search Results' : 'Nearby Restaurants'}
        </h2>
        {restaurantsToDisplay.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {restaurantsToDisplay.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 border-2 border-dashed rounded-lg">
            <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold">No Results Found</h3>
            <p className="mt-2 text-muted-foreground">
              We couldn't find any matches for "{searchQuery}". Try a different search.
            </p>
          </div>
        )}
      </section>
      
      <section className="container mx-auto px-4 md:px-6">
        <AiRecommendations />
      </section>
    </div>
  );
}
