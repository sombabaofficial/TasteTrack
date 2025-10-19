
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
        imageUrl: getImage('food-pad-thai'),
        imageHint: 'pad thai',
      },
      {
        id: 'green-curry',
        name: 'Green Curry',
        description: 'Spicy green curry with chicken, bamboo shoots, and basil.',
        price: 14.50,
        imageUrl: getImage('food-green-curry'),
        imageHint: 'thai green curry',
      },
    ],
  },
  {
    id: 'chai-corner',
    name: 'Chai Corner',
    categories: ['Tea', 'Café'],
    rating: 4.9,
    deliveryTime: 10,
    imageUrl: getImage('restaurant-chai-1'),
    imageHint: 'tea shop',
    menu: [
      {
        id: 'masala-chai',
        name: 'Masala Chai',
        description: 'Aromatic and spiced black tea brewed with milk and a blend of spices.',
        price: 3.99,
        imageUrl: getImage('food-chai-masala'),
        imageHint: 'masala chai',
      },
      {
        id: 'ginger-chai',
        name: 'Ginger Chai',
        description: 'A zesty and warming tea infused with fresh ginger and milk.',
        price: 3.99,
        imageUrl: getImage('food-chai-ginger'),
        imageHint: 'ginger tea',
      },
      {
        id: 'cardamom-chai',
        name: 'Cardamom Chai',
        description: 'A fragrant and soothing tea flavored with crushed cardamom pods.',
        price: 3.99,
        imageUrl: getImage('food-chai-cardamom'),
        imageHint: 'cardamom tea',
      },
    ],
  },
  {
    id: 'momo-mountain',
    name: 'Momo Mountain',
    categories: ['Dumplings', 'Nepalese'],
    rating: 4.8,
    deliveryTime: 30,
    imageUrl: getImage('restaurant-momo-1'),
    imageHint: 'himalayan restaurant',
    menu: [
      {
        id: 'steamed-chicken-momos',
        name: 'Steamed Chicken Momos',
        description: '8 delicate dumplings filled with seasoned ground chicken, served with a tangy dipping sauce.',
        price: 10.99,
        imageUrl: getImage('food-momo-chicken'),
        imageHint: 'chicken momos',
      },
      {
        id: 'fried-veg-momos',
        name: 'Fried Vegetable Momos',
        description: '8 crispy fried dumplings stuffed with a mix of fresh vegetables and spices.',
        price: 9.99,
        imageUrl: getImage('food-momo-veg'),
        imageHint: 'vegetable momos',
      },
      {
        id: 'paneer-momos',
        name: 'Paneer Momos',
        description: '8 soft dumplings filled with spiced Indian cottage cheese (paneer) and herbs.',
        price: 10.49,
        imageUrl: getImage('food-momo-paneer'),
        imageHint: 'paneer momos',
      },
    ],
  },
];

    