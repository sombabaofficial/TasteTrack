
import type { Restaurant, Category } from '@/lib/types';
import { Pizza, Fish, Soup, VenetianMask, UtensilsCrossed, Coffee, Leaf, Salad, Utensils } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
    const image = PlaceHolderImages.find((img) => img.id === id);
    if (!image) {
        console.warn(`Image with id "${id}" not found. Using default placeholder.`);
        return 'https://placehold.co/600x400';
    }
    return image.imageUrl;
};


export const categories: Category[] = [
  { name: 'Pizza', icon: Pizza },
  { name: 'Sushi', icon: Fish },
  { name: 'Italian', icon: VenetianMask },
  { name: 'Indian', icon: Soup },
  { name: 'Mexican', icon: UtensilsCrossed },
  { name: 'Café', icon: Coffee },
  { name: 'Thai', icon: Utensils },
  { name: 'Chinese', icon: Utensils },
  { name: 'Greek', icon: Salad },
  { name: 'Vegan', icon: Leaf },
  { name: 'Tea', icon: Coffee },
  { name: 'Dumplings', icon: Utensils },
];

export const restaurants: Restaurant[] = [
  {
    id: 'pizza-palace',
    name: 'Pizza Palace',
    categories: ['Pizza', 'Italian'],
    rating: 4.5,
    deliveryTime: 25,
    imageUrl: getImage('restaurant-pizza-1'),
    imageHint: 'pizza restaurant',
    menu: [
      {
        id: 'margherita',
        name: 'Margherita Pizza',
        description: 'Classic delight with 100% real mozzarella cheese',
        price: 9.99,
        imageUrl: getImage('food-pizza-margherita'),
        imageHint: 'margherita pizza',
      },
      {
        id: 'pepperoni',
        name: 'Pepperoni Pizza',
        description: 'A classic with spicy pepperoni and mozzarella cheese.',
        price: 11.99,
        imageUrl: getImage('food-pizza-pepperoni'),
        imageHint: 'pepperoni pizza',
      },
    ],
  },
  {
    id: 'sushi-central',
    name: 'Sushi Central',
    categories: ['Sushi', 'Japanese'],
    rating: 4.8,
    deliveryTime: 35,
    imageUrl: getImage('restaurant-sushi-1'),
    imageHint: 'sushi bar',
    menu: [
      {
        id: 'sushi-combo',
        name: 'Sushi Combo',
        description: 'An assortment of fresh nigiri and maki rolls.',
        price: 22.5,
        imageUrl: getImage('food-sushi-roll'),
        imageHint: 'sushi rolls',
      },
      {
        id: 'salmon-sashimi',
        name: 'Salmon Sashimi',
        description: '5 pieces of premium, melt-in-your-mouth salmon.',
        price: 15.0,
        imageUrl: getImage('food-sashimi'),
        imageHint: 'salmon sashimi',
      },
    ],
  },
  {
    id: 'burger-barn',
    name: 'Burger Barn',
    categories: ['Burgers', 'American'],
    rating: 4.2,
    deliveryTime: 20,
    imageUrl: getImage('restaurant-burger-1'),
    imageHint: 'burger diner',
    menu: [
      {
        id: 'classic-cheeseburger',
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with cheddar cheese, lettuce, and tomato.',
        price: 8.99,
        imageUrl: getImage('food-cheeseburger'),
        imageHint: 'cheeseburger fries',
      },
      {
        id: 'veggie-delight',
        name: 'Veggie Delight Burger',
        description: 'A delicious patty made from fresh vegetables and spices.',
        price: 9.49,
        imageUrl: getImage('food-veggie-burger'),
        imageHint: 'veggie burger',
      },
    ],
  },
  {
    id: 'curry-kingdom',
    name: 'Curry Kingdom',
    categories: ['Indian'],
    rating: 4.7,
    deliveryTime: 40,
    imageUrl: getImage('restaurant-indian-1'),
    imageHint: 'indian restaurant',
    menu: [
      {
        id: 'butter-chicken',
        name: 'Butter Chicken',
        description: 'Tender chicken in a creamy, spiced tomato sauce.',
        price: 14.99,
        imageUrl: getImage('food-butter-chicken'),
        imageHint: 'butter chicken',
      },
      {
        id: 'samosa-duo',
        name: 'Samosa Duo',
        description: 'Two crispy pastries filled with spiced potatoes and peas.',
        price: 5.99,
        imageUrl: getImage('food-samosa'),
        imageHint: 'vegetable samosas',
      },
    ],
  },
    {
    id: 'the-daily-grind',
    name: 'The Daily Grind',
    categories: ['Café', 'Bakery'],
    rating: 4.9,
    deliveryTime: 15,
    imageUrl: getImage('restaurant-cafe-1'),
    imageHint: 'cozy cafe',
    menu: [
      {
        id: 'artisan-latte',
        name: 'Artisan Latte',
        description: 'Expertly crafted espresso with steamed milk and foam art.',
        price: 4.5,
        imageUrl: getImage('food-latte'),
        imageHint: 'coffee latte',
      },
      {
        id: 'butter-croissant',
        name: 'Butter Croissant',
        description: 'Flaky, buttery, and freshly baked throughout the day.',
        price: 3.5,
        imageUrl: getImage('food-croissant'),
        imageHint: 'butter croissant',
      },
    ],
  },
  {
    id: 'thai-bloom',
    name: 'Thai Bloom',
    categories: ['Thai'],
    rating: 4.6,
    deliveryTime: 35,
    imageUrl: getImage('restaurant-thai-1'),
    imageHint: 'thai restaurant',
    menu: [
      {
        id: 'pad-thai',
        name: 'Pad Thai',
        description: 'Stir-fried rice noodles with shrimp, tofu, peanuts, and lime.',
        price: 13.99,
        imageUrl: 'https://images.unsplash.com/photo-1569718212165-fb692659b93b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwYWQlMjB0aGFpfGVufDB8fHx8MTc2MjI0NzU0OHww&ixlib=rb-4.0.3&q=80&w=1080',
        imageHint: 'pad thai',
      },
      {
        id: 'green-curry',
        name: 'Green Curry',
        description: 'Spicy green curry with chicken, bamboo shoots, and basil.',
        price: 14.50,
        imageUrl: 'https://images.unsplash.com/photo-1572455885603-c15c2f37c950?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx0aGFpJTIwZ3JlZW4lMjBjdXJyeXxlbnwwfHx8fDE3NjIyNDc1NDh8MA&ixlib=rb-4.0.3&q=80&w=1080',
        imageHint: 'thai green curry',
      },
    ],
  },
  {
    id: 'tea-center',
    name: 'Tea Center',
    categories: ['Tea', 'Café'],
    rating: 4.9,
    deliveryTime: 10,
    imageUrl: 'https://images.unsplash.com/photo-1582317319374-27993d014b69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0ZWEpJTIwc2hvcHxlbnwwfHx8fDE3NjI0MjYxMDV8MA&ixlib=rb-4.0.3&q=80&w=1080',
    imageHint: 'tea shop',
    menu: [
      {
        id: 'masala-chai',
        name: 'Masala Chai',
        description: 'Aromatic and spicy tea, brewed with a mix of Indian spices and milk.',
        price: 3.50,
        imageUrl: 'https://images.unsplash.com/photo-1567880322453-c6492b2d97c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtYXNhbGElMjBjaGFpfGVufDB8fHx8MTc2MjQyNjEwNXww&ixlib=rb-4.0.3&q=80&w=1080',
        imageHint: 'masala chai',
      },
      {
        id: 'green-tea',
        name: 'Japanese Green Tea',
        description: 'A refreshing and healthy classic, served hot.',
        price: 3.00,
        imageUrl: 'https://images.unsplash.com/photo-1627894017333-1490c42735d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYXxlbnwwfHx8fDE3NjI0MjYxMDV8MA&ixlib=rb-4.0.3&q=80&w=1080',
        imageHint: 'green tea',
      },
    ],
  },
];
