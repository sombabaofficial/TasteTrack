import type { Restaurant, Category } from '@/lib/types';
import { Pizza, Fish, Soup, VenetianMask, UtensilsCrossed, Coffee } from 'lucide-react';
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
    id: 'taco-fiesta',
    name: 'Taco Fiesta',
    categories: ['Mexican'],
    rating: 4.4,
    deliveryTime: 30,
    imageUrl: getImage('restaurant-mexican-1'),
    imageHint: 'mexican restaurant',
    menu: [
      {
        id: 'carne-asada-tacos',
        name: 'Carne Asada Tacos',
        description: 'Three grilled steak tacos on corn tortillas with salsa.',
        price: 12.99,
        imageUrl: getImage('food-tacos'),
        imageHint: 'beef tacos',
      },
      {
        id: 'grande-burrito',
        name: 'Grande Burrito',
        description: 'A large burrito with your choice of filling, rice, and beans.',
        price: 11.5,
        imageUrl: getImage('food-burrito'),
        imageHint: 'chicken burrito',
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
];
