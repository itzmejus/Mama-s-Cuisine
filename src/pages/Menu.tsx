import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

interface MenuItem {
  name: string;
  price: string;
  tag?: string;
}

interface MenuSection {
  title: string;
  emoji: string;
  note?: string;
  items: MenuItem[];
}

const menuData: Record<string, MenuSection[]> = {
  breakfast: [
    {
      title: 'Breakfast',
      emoji: '🥞',
      note: 'Morning Time Only · Served 8:00 AM – 11:30 AM',
      items: [
        { name: 'Masala Dosa', price: '7.00 AED' },
        { name: 'Ghee Roast', price: '7.00 AED' },
        { name: 'Onion Uthappam', price: '7.00 AED' },
        { name: 'Masala Uthappam', price: '9.00 AED' },
        { name: 'Paper Dosa Set', price: '9.00 AED' },
        { name: 'Egg Dosa Set', price: '9.00 AED' },
        { name: 'Onion Dosa Set', price: '7.00 AED' },
        { name: 'Uzhunnu Vada Set', price: '6.00 AED' },
        { name: 'Appam Muttakari', price: '9.00 AED' },
        { name: 'Porotta Green Peas', price: '6.00 AED' },
        { name: 'Idli Set (+Vada)', price: '5.00 / 6.50 AED' },
        { name: 'Dosa Set (+Vada)', price: '5.00 / 6.50 AED' },
        { name: 'Poori Baji', price: '6.00 AED' },
        { name: 'Idiyappam Set', price: '6.00 AED' },
      ],
    },
    {
      title: 'Breads',
      emoji: '🫓',
      items: [
        { name: 'Porotta', price: '1.00 AED' },
        { name: 'Chappathi', price: '1.00 AED' },
        { name: 'Nool Porotta', price: '1.50 AED' },
        { name: 'Wheat Porotta', price: '1.50 AED' },
        { name: 'Dosa', price: '1.00 AED' },
        { name: 'Wheat Dosa', price: '1.50 AED' },
        { name: 'Nice Dosa', price: '1.50 AED' },
        { name: 'Nice Pathiri', price: '1.00 AED' },
        { name: 'NeyPathal', price: '1.50 AED' },
        { name: 'Poori', price: '1.50 AED' },
        { name: 'Vellappam', price: '1.50 AED' },
        { name: 'Idiyappam', price: '1.50 AED' },
        { name: 'Upma', price: '5.00 AED' },
        { name: 'Chi. Curry', price: '10.00 / 13.00 AED' },
        { name: 'Green Peas Curry', price: '5.00 AED' },
        { name: 'Cherupayar', price: '5.00 AED' },
      ],
    },
    {
      title: 'Breakfast Sp. Curry',
      emoji: '🍲',
      items: [
        { name: 'Egg Roast', price: '6.00 / 8.00 AED' },
        { name: 'Kadala Curry', price: '5.00 AED' },
        { name: 'Beef Curry', price: '10.00 / 14.00 AED' },
        { name: 'Fish Curry', price: '8.00 / 10.00 AED' },
      ],
    },
  ],
  biriyani: [
    {
      title: 'Biriyani Special',
      emoji: '🍛',
      items: [
        { name: 'Chicken Dum Biriyani', price: '13.00 AED', tag: 'BESTSELLER' },
        { name: 'Beef Dum Biriyani', price: '15.00 AED' },
        { name: 'Chembu Dum Biriyani', price: '13.00 AED' },
        { name: 'Pothi Biriyani (Chicken)', price: '16.00 AED' },
        { name: 'Pothi Biriyani (Beef)', price: '17.00 AED' },
        { name: 'Pothi Biriyani (Mutton)', price: '18.00 AED' },
        { name: 'Special Charcoal Biriyani', price: '16.50 / 28.00 / 44.00 AED' },
        { name: 'Broasted Biriyani', price: '18.00 AED' },
        { name: 'Mutton Biriyani', price: '16.00 AED' },
        { name: 'Prawns Biriyani', price: '18.00 AED' },
        { name: 'Chicken Fry Biriyani', price: '13.00 AED' },
        { name: 'King Fish Biriyani', price: 'APS' },
        { name: 'Hamour Biriyani', price: 'APS' },
        { name: '65 Biriyani', price: '16.00 AED' },
        { name: 'Sherry Biriyani', price: 'APS' },
        { name: 'Tikka Biriyani (Chi/Mut)', price: '23.00 / 28.00 AED' },
        { name: 'Kabab Biriyani (Chi/Mut)', price: '23.00 / 28.00 AED' },
        { name: 'Hyderabadi Biriyani', price: '16.00 AED' },
        { name: 'Egg Biriyani', price: '11.00 AED' },
        { name: 'Veg. Biriyani', price: '11.00 AED' },
      ],
    },
  ],
  chicken: [
    {
      title: 'Chicken Special',
      emoji: '🍗',
      items: [
        { name: 'Chicken Roast', price: '14.00 AED' },
        { name: 'Chicken Curry', price: '13.00 AED' },
        { name: 'Chicken Masala', price: '14.00 AED' },
        { name: 'Chicken Kadai', price: '15.00 AED' },
        { name: 'Chicken Varattiyathu', price: '14.00 AED' },
        { name: 'Chicken Pepper', price: '15.00 AED' },
        { name: 'Chicken Kanthari', price: '15.00 AED' },
        { name: 'Chicken Chukka', price: '14.00 AED' },
        { name: 'Chicken Kuruma', price: '14.00 AED' },
        { name: 'Chicken Varatharachathu', price: '15.00 AED' },
        { name: 'Chicken Pollichathu', price: '20.00 AED', tag: 'SPECIAL' },
        { name: 'Chicken Mulakittathu', price: '14.00 AED' },
        { name: 'Chicken Stew', price: '14.00 AED' },
        { name: 'Chicken Perat', price: '14.00 AED' },
        { name: 'Chicken Fry Masala', price: '15.00 AED' },
        { name: 'Tikka Masala (Half/Full)', price: '18.00 / 28.00 AED' },
        { name: 'Chicken Lollypop', price: '16.00 AED' },
        { name: 'Chicken 65', price: '13.00 AED' },
        { name: 'Chicken Fry', price: '8.00 AED' },
        { name: 'Chicken Chatti Curry', price: '18.00 AED', tag: 'SIGNATURE' },
        { name: 'Butter Chicken Masala', price: '16.00 AED', tag: 'POPULAR' },
      ],
    },
    {
      title: "Chef's Special – Chicken",
      emoji: '⭐',
      items: [
        { name: 'Chicken Afghani', price: '16.00 AED', tag: 'SIGNATURE' },
        { name: 'Chicken Malvani', price: '16.00 AED' },
        { name: 'Chicken Green Masala', price: '15.00 AED' },
        { name: 'Chicken Chatty Curry', price: '18.00 AED' },
        { name: 'Murgh Patiala', price: '16.00 AED' },
        { name: 'Murgh Hariyali', price: '16.00 AED' },
        { name: 'Chicken Mappas', price: '16.00 AED' },
        { name: 'Dragon Chicken', price: '16.00 AED' },
        { name: 'Chicken Wayanadan', price: '16.00 AED' },
        { name: 'Honey Chicken', price: '16.00 AED' },
      ],
    },
  ],
  beef: [
    {
      title: 'Beef Special',
      emoji: '🥩',
      items: [
        { name: 'Beef Curry', price: '14.00 AED' },
        { name: 'Beef Masala', price: '15.00 AED' },
        { name: 'Beef Fry', price: '15.00 AED' },
        { name: 'Beef Ularthiyath', price: '16.00 AED' },
        { name: 'Achayans Beef Fry', price: '16.00 AED' },
        { name: 'Beef Dry Fry', price: '18.00 AED' },
        { name: 'Beef Chukka', price: '16.00 AED' },
        { name: 'Beef Pepper', price: '16.00 AED' },
        { name: 'Beef Stew', price: '16.00 AED' },
        { name: 'Beef Kuruma', price: '16.00 AED' },
        { name: 'Beef Pollichathu', price: '23.00 AED', tag: 'SPECIAL' },
        { name: 'Beef Kanthari', price: '18.00 AED' },
        { name: 'Beef Coconut Fry', price: '16.00 AED' },
        { name: 'Beef Wayanadan', price: '16.00 AED' },
        { name: 'Beef Chatti Curry', price: '25.00 AED' },
        { name: 'Beef Mulaku Curry', price: '16.00 AED' },
        { name: 'Beef Roast', price: '16.00 AED' },
        { name: 'Beef Varattiyath', price: '16.00 AED' },
        { name: 'Beef Pollichathu', price: '18.00 AED' },
      ],
    },
    {
      title: "Chef's Special – Beef",
      emoji: '⭐',
      items: [
        { name: 'BeeFum Boliyum', price: '10.00 AED' },
        { name: 'Qalb Nirachathu', price: '12.00 AED', tag: 'RARE' },
        { name: 'Beef Wayanadan', price: '16.00 / 22.00 AED' },
        { name: 'Idukki Gold', price: '18.00 AED' },
        { name: 'Beef Idichathu', price: '18.00 AED' },
      ],
    },
  ],
  mutton: [
    {
      title: 'Mutton Special',
      emoji: '🐑',
      items: [
        { name: 'Mutton Roast', price: '18.00 AED' },
        { name: 'Mutton Mulaku Curry', price: '18.00 AED' },
        { name: 'Mutton Masala', price: '17.00 AED' },
        { name: 'Mutton Fry', price: '18.00 AED' },
        { name: 'Mutton Pepper Masala', price: '18.00 AED' },
        { name: 'Mutton Varattiyath', price: '18.00 AED' },
        { name: 'Mutton Kadai', price: '18.00 AED' },
        { name: 'Mutton Kuruma', price: '20.00 AED' },
        { name: 'Mutton Curry', price: '17.00 AED' },
        { name: 'Mutton Chukka', price: '17.00 AED' },
        { name: 'Mutton Tikka Masala', price: '30.00 AED', tag: 'PREMIUM' },
        { name: 'Mutton Chatti Curry', price: '30.00 AED' },
        { name: 'Mutton Kanthari', price: '20.00 AED' },
        { name: 'Mutton Pollichathu', price: '30.00 AED', tag: 'SPECIAL' },
      ],
    },
  ],
  seafood: [
    {
      title: 'Seafood Special',
      emoji: '🦞',
      note: 'Fresh fish varieties: Hammour, Sea Bass, Sea Bream, Red Snapper, Hammour Fillet, Sherry, King Fish, Prawns',
      items: [
        { name: 'Fish Grilled Arabic Masala', price: 'APS' },
        { name: 'Fish Grilled Spicy Masala', price: 'APS' },
        { name: 'Fish Grilled Green Chilli Masala', price: 'APS' },
        { name: 'Fish Grilled Black Pepper', price: 'APS' },
        { name: 'Fish Grilled Peri Peri', price: 'APS' },
        { name: 'Fish Pollichathu', price: 'APS' },
        { name: 'Fish Tawa', price: 'APS' },
        { name: 'Seafood Platter', price: 'APS' },
        { name: 'Prawns Masala', price: '16.00 AED' },
        { name: 'Prawns Roost', price: '18.00 AED' },
        { name: 'Prawns Nadan Curry', price: '18.00 AED' },
        { name: 'Prawns Dry Fry', price: '18.00 AED' },
        { name: 'Prawns Pepper Roast', price: '18.00 AED' },
        { name: 'Kuttanadan Fish Tawa', price: 'APS' },
        { name: 'Kuttanadan Fish Curry', price: 'APS' },
        { name: 'King Fish Masala (Fresh)', price: '18.00 AED' },
        { name: 'King Fish Pollichathu (Fresh)', price: '24.00 AED', tag: 'SIGNATURE' },
        { name: 'King Fish Mulakittathu (Fresh)', price: '16.00 AED' },
        { name: 'King Fish Mango Curry (Fresh)', price: '20.00 AED' },
        { name: 'King Fish Fry (Fresh)', price: '16.00 AED' },
        { name: 'Hammour Masala', price: 'APS' },
        { name: 'Hammour Fry', price: 'APS' },
      ],
    },
    {
      title: "Chef's Special – Seafood",
      emoji: '⭐',
      items: [
        { name: 'Prawns Chatty Curry', price: '20.00 AED' },
        { name: 'Fish Chatty Curry', price: 'APS' },
        { name: 'Chemmeen Pollichathu', price: '22.00 AED', tag: 'SIGNATURE' },
        { name: 'Chemmeen Tawa Fry', price: '18.00 AED' },
        { name: 'King Fish Pollichathu', price: '22.00 AED' },
        { name: 'Ayala Pollichathu', price: 'APS' },
        { name: 'Ayala Tawa Fry', price: 'APS' },
      ],
    },
  ],
  veg: [
    {
      title: 'Veg. Special',
      emoji: '🥦',
      items: [
        { name: 'Paneer Butter Masala', price: '17.00 AED' },
        { name: 'Paneer Chilly', price: '16.00 AED' },
        { name: 'Paneer Manchurian', price: '16.00 AED' },
        { name: 'Paneer Roast', price: '16.00 AED' },
        { name: 'Kadai Paneer', price: '16.00 AED' },
        { name: 'Kadai Veg.', price: '13.00 AED' },
        { name: 'Mushroom Masala', price: '13.00 AED' },
        { name: 'Mushroom Fry', price: '13.00 AED' },
        { name: 'Mushroom Pepper Roast', price: '15.00 AED' },
        { name: 'Mushroom Manchurian', price: '15.00 AED' },
        { name: 'Mushroom Chilly', price: '15.00 AED' },
        { name: 'Aloo Mutter', price: '13.00 AED' },
        { name: 'Aloo Gobi', price: '13.00 AED' },
        { name: 'Dal Fry', price: '8.00 AED' },
        { name: 'Bindhi Masala', price: '10.00 AED' },
        { name: 'Gobi Manchurian', price: '14.00 AED' },
        { name: 'Chilli Gobi', price: '13.00 AED' },
        { name: 'Gobi 65', price: '13.00 AED' },
        { name: 'Tomato Fry', price: '10.00 AED' },
        { name: 'Vegetable Mix', price: '8.00 / 12.00 AED' },
        { name: 'Vegetable Kuruma', price: '8.00 / 12.00 AED' },
        { name: 'Paneer Masala', price: '15.00 AED' },
        { name: 'Paneer Kadai', price: '15.00 AED' },
      ],
    },
    {
      title: 'Egg Special',
      emoji: '🥚',
      items: [
        { name: 'Egg Masala', price: '6.00 / 8.00 AED' },
        { name: 'Egg Bhurji', price: '5.00 / 8.00 AED' },
        { name: 'Egg Roast', price: '6.00 / 8.00 AED' },
        { name: 'Egg Curry', price: '6.00 / 8.00 AED' },
      ],
    },
  ],
  rice: [
    {
      title: 'Rice & Porotta',
      emoji: '🍚',
      items: [
        { name: 'Ghee Rice + Chicken Curry', price: '15.00 AED' },
        { name: 'Ghee Rice + Beef Curry', price: '16.00 AED' },
        { name: 'Tomato Rice', price: '12.00 AED' },
        { name: 'Lemon Rice', price: '12.00 AED' },
        { name: 'Curd Rice', price: '12.00 AED' },
        { name: 'Veg. Pulao', price: '12.00 AED' },
        { name: 'Chicken Pulao', price: '13.00 AED' },
        { name: 'Kashmiri Pulao', price: '13.00 AED' },
        { name: 'Kothu Porotta (Chi/Beef/Egg)', price: '15.00 / 17.00 / 13.00 AED' },
        { name: 'Nidhi Porotta (Chicken)', price: '16.00 AED', tag: 'SPECIAL' },
        { name: 'Nidhi Porotta (Beef)', price: '19.00 AED' },
        { name: 'Kappa Meen Curry', price: '20.00 AED' },
        { name: 'Paal Kappa', price: '11.00 AED' },
        { name: 'Paal Kappa Beef Combo', price: '20.00 AED' },
        { name: 'Kappa Biriyani (Chicken)', price: '14.00 AED' },
        { name: 'Kappa Biriyani (Beef)', price: '16.00 AED' },
        { name: 'Erachy Choru', price: '13.00 AED' },
        { name: 'Theenga Choru + Beef Curry', price: '15.00 AED' },
      ],
    },
  ],
  soup: [
    {
      title: 'Soup Special',
      emoji: '🍜',
      items: [
        { name: 'Hot & Sour Veg/Chicken', price: '10.00 / 11.00 AED' },
        { name: 'Chicken Sweet Corn Soup', price: '10.00 / 11.00 AED' },
        { name: 'Cream Of Veg/Mutt Mushroom', price: '10.00 AED' },
        { name: 'SeaFood Soup', price: '11.00 AED' },
        { name: 'Mutton Soup', price: '12.00 AED' },
        { name: 'Veg./Chicken Clear Soup', price: '10.00 / 11.00 AED' },
        { name: 'Veg./Chicken Noodles Soup', price: '10.00 / 11.00 AED' },
        { name: 'Veg./Chicken Manchow Soup', price: '10.00 / 11.00 AED' },
      ],
    },
    {
      title: 'Salad Special',
      emoji: '🥗',
      items: [
        { name: 'Green Salad', price: '6.00 / 10.00 AED' },
        { name: 'Garlic Paste', price: '5.00 / 10.00 AED' },
        { name: 'Hummus', price: '5.00 / 10.00 AED' },
        { name: 'Mexican Chicken Salad', price: '16.00 AED' },
        { name: 'Fattoush', price: '11.00 AED' },
      ],
    },
    {
      title: 'Starters',
      emoji: '🍢',
      items: [
        { name: 'Butterfly Prawns Plate', price: '25.00 AED' },
        { name: 'Chicken Fillet Plate', price: '16.00 AED' },
        { name: 'Meat Nashif Plate', price: '16.00 AED' },
        { name: 'Jumbo Prawns Plate', price: '18.00 AED' },
        { name: 'Hotdog Plate', price: '15.00 AED' },
        { name: 'Prawns Nashif Plate', price: '20.00 AED' },
        { name: 'Chicken Nashif Plate', price: '15.00 AED' },
        { name: 'Spring Roll Chi/Veg', price: '15.00 AED' },
        { name: 'Falafel Plate', price: '15.00 AED' },
        { name: 'Potato Spicy', price: '11.00 AED' },
        { name: 'Chicken Nuggets Plate', price: '16.00 AED' },
      ],
    },
    {
      title: 'Potato Special',
      emoji: '🍟',
      items: [
        { name: 'French Fries', price: '6.00 / 10.00 AED' },
        { name: 'Onion Rings', price: '8.00 / 12.00 AED' },
        { name: 'Potato Rings', price: '8.00 / 12.00 AED' },
        { name: 'Potato Wedges', price: '8.00 / 12.00 AED' },
        { name: 'Popcorn Plate', price: '11.00 / 15.00 AED' },
        { name: 'Mixed Potato', price: '12.00 AED' },
        { name: 'Potato Cheese Special Sauce', price: '15.00 AED' },
        { name: 'Potato Cheese With Jalapeno', price: '17.00 AED' },
        { name: 'Loaded Fries', price: '22.00 AED' },
        { name: 'Potato Cheese With Sauce Cheetos', price: '19.00 AED' },
        { name: 'Mixed Potato Special Sauce', price: '18.00 AED' },
        { name: 'Wedges Special Cheetos', price: '19.00 AED' },
        { name: 'Popcorn With Special Sauce', price: '16.00 AED' },
        { name: 'Potato Chicken With Special Sauce', price: '21.00 AED' },
        { name: 'Popcorn Cheetos With Special Sauce', price: '19.00 AED' },
        { name: 'Potato Wedges With Cheese', price: '17.00 AED' },
      ],
    },
  ],
  charcoal: [
    {
      title: 'Charcoal & Grill Special',
      emoji: '🔥',
      items: [
        { name: 'Mamas Special Charcoal', price: '22.00 / 42.00 AED', tag: 'SIGNATURE' },
        { name: 'Pepper Chicken Charcoal', price: '21.00 / 38.00 AED' },
        { name: 'Chi. Charcoal Pollichathu', price: '41.00 AED' },
        { name: 'Peri Peri Charcoal', price: '22.00 / 39.00 AED' },
        { name: 'Green Chilli Charcoal', price: '21.00 / 37.00 AED' },
        { name: 'Spicy Chicken Charcoal', price: '21.00 / 38.00 AED' },
        { name: 'Chi. Charcoal Thoombichathu', price: '24.00 / 43.00 AED' },
        { name: 'Chicken Charcoal', price: '20.00 / 37.00 AED' },
        { name: 'Mix Chicken Charcoal', price: '21.00 / 40.00 AED' },
        { name: 'Cheese Chicken Charcoal', price: '24.00 / 43.00 AED' },
        { name: 'Ginger Charcoal', price: '21.00 / 38.00 AED' },
        { name: 'Garlic Charcoal', price: '21.00 / 38.00 AED' },
        { name: 'Honey Chicken Charcoal', price: '22.00 / 42.00 AED' },
        { name: 'Afgani Chicken Charcoal', price: '22.00 / 42.00 AED' },
        { name: 'Chicken Dynamite Charcoal', price: '22.00 / 42.00 AED' },
        { name: 'Chicken Tikka', price: '22.00 AED' },
        { name: 'Mutton Kabab', price: '28.00 AED' },
        { name: 'Mini Mixed Grill', price: '25.00 AED' },
        { name: 'Mix Grill Special', price: '54.00 / 98.00 AED', tag: 'GRAND' },
        { name: 'Mutton Tikka', price: '28.00 AED' },
        { name: 'Chicken Kabab', price: '22.00 AED' },
        { name: 'Chicken Tikka Yoghurt', price: '24.00 AED' },
        { name: 'Mutton Tikka Yoghurt', price: '30.00 AED' },
        { name: 'Arayes Chi./Mut.', price: '22.00 / 30.00 AED' },
        { name: 'Grilled Shish Tawook', price: '24.00 AED' },
        { name: 'Chicken Wings', price: '22.00 AED' },
      ],
    },
  ],
  shawarma: [
    {
      title: 'Shawarma Special',
      emoji: '🌯',
      items: [
        { name: "Mama's Cuisine Arabic", price: '12.00 AED', tag: 'SIGNATURE' },
        { name: 'Special Shawarma', price: '11.50 AED' },
        { name: 'Shawarma Roll Normal', price: '6.00 AED' },
        { name: 'Shawarma Roll Spicy', price: '7.00 AED' },
        { name: 'Shawarma Meal (2 Shawarma + Potato + Pepsi)', price: '15.00 / 16.00 AED' },
        { name: 'Hassan Mathar', price: '6.50 / 7.50 AED' },
        { name: 'Shawarma Porotta', price: '7.00 / 8.00 AED' },
        { name: 'Shawarma Combo', price: '8.50 / 9.00 AED' },
        { name: 'Shawarma Plate', price: '21.00 / 22.00 AED' },
        { name: 'Arabic Shawarma', price: '12.50 / 13.50 AED' },
        { name: 'Shawarma Club', price: '13.50 / 14.50 AED' },
        { name: 'Rocket Shawarma', price: '14.50 AED' },
      ],
    },
  ],
  chinese: [
    {
      title: 'Chinese Specials',
      emoji: '🥢',
      items: [
        { name: 'Momos Veg/Chi.', price: '17.00 / 18.00 AED' },
        { name: 'Chilly Chicken', price: '15.00 AED' },
        { name: 'Chicken Lollipop', price: '16.00 AED' },
        { name: 'Chicken 65', price: '13.00 AED' },
        { name: 'Chicken Manchurian', price: '16.00 AED' },
        { name: 'Chicken Cashewnut', price: '18.00 AED' },
        { name: 'Ginger Chicken', price: '15.00 AED' },
        { name: 'Beef Oyster', price: '18.00 AED' },
        { name: 'Beef Manchurian', price: '18.00 AED' },
        { name: 'Chilly Beef', price: '16.00 AED' },
        { name: 'Beef Pepper Crispy', price: '18.00 AED' },
        { name: 'Chilly Prawns', price: '19.00 AED' },
        { name: 'Prawns Manchurian', price: '19.00 AED' },
        { name: 'Fish Manchurian', price: '18.00 AED' },
        { name: 'Chilly Fish', price: '19.00 AED' },
        { name: 'Schezwan Fish', price: '18.00 AED' },
      ],
    },
    {
      title: 'Fried Rice',
      emoji: '🍳',
      items: [
        { name: 'Chicken Fried Rice', price: '16.00 AED' },
        { name: 'Beef Fried Rice', price: '17.00 AED' },
        { name: 'Egg Fried Rice', price: '13.00 AED' },
        { name: 'Veg Fried Rice', price: '13.00 AED' },
        { name: 'Prawns Fried Rice', price: '20.00 AED' },
        { name: 'Mixed Fried Rice', price: '20.00 AED' },
        { name: 'Schezwan Chi. Fried Rice', price: '17.00 AED' },
        { name: 'Schezwan Veg. Fried Rice', price: '14.00 AED' },
        { name: 'Schezwan Egg Fried Rice', price: '14.00 AED' },
        { name: 'Schezwan Prawns Fried Rice', price: '21.00 AED' },
        { name: 'Schezwan Mix Fried Rice', price: '20.00 AED' },
        { name: 'Singapore Chi. Fried Rice', price: '20.00 AED' },
        { name: 'Singapore Veg. Fried Rice', price: '14.00 AED' },
        { name: 'Singapore Egg Fried Rice', price: '15.00 AED' },
        { name: 'Singapore Prawns Fried Rice', price: '20.00 AED' },
        { name: 'Singapore Mix Fried Rice', price: '20.00 AED' },
      ],
    },
    {
      title: 'Noodles',
      emoji: '🍜',
      items: [
        { name: 'Chicken Noodles', price: '16.00 AED' },
        { name: 'Beef Noodles', price: '17.00 AED' },
        { name: 'Egg Noodles', price: '13.00 AED' },
        { name: 'Veg Noodles', price: '13.00 AED' },
        { name: 'Prawns Noodles', price: '20.00 AED' },
        { name: 'Mixed Noodles', price: '22.00 AED' },
        { name: 'Schezwan Chi. Noodles', price: '17.00 AED' },
        { name: 'Schezwan Veg. Noodles', price: '14.00 AED' },
        { name: 'Schezwan Egg Noodles', price: '14.00 AED' },
        { name: 'Schezwan Prawns Noodles', price: '21.00 AED' },
        { name: 'Schezwan Mix Noodles', price: '22.00 AED' },
        { name: 'Singapore Chi. Noodles', price: '20.00 AED' },
        { name: 'Singapore Veg. Noodles', price: '14.00 AED' },
        { name: 'Singapore Egg Noodles', price: '15.00 AED' },
        { name: 'Singapore Prawns Noodles', price: '22.00 AED' },
        { name: 'Singapore Mix Noodles', price: '22.00 AED' },
      ],
    },
  ],
  broasted: [
    {
      title: 'Broasted Chicken',
      emoji: '🍗',
      items: [
        { name: 'Snack Meal (5 Pcs + Bun + Fries + Cola)', price: '13.00 AED' },
        { name: 'Dinner Meal (7 Pcs + Bun + Fries + M.Coleslaw + Cola)', price: '19.00 AED' },
        { name: 'Jumbo Meal (9 Pcs + Bun + Fries + M.Coleslaw + Cola)', price: '35.00 AED' },
        { name: 'Wings Meal (8 Pcs Wings + Bun + Fries + Coleslaw + Cola)', price: '28.00 AED' },
        { name: 'Leg Meal (5 Pcs + Bun + Fries + Coleslaw + Cola)', price: '30.00 AED' },
        { name: 'Mini Meal (4 Pcs + Bun + Fries + A/Garlic)', price: '20.00 AED' },
        { name: 'Family Meal-1 (9 Pcs + 4 Bun + Fries + M.Coleslaw + 1.5L Cola)', price: '50.00 AED', tag: 'FAMILY' },
        { name: 'Family Meal-2 (15 Pcs + 8 Bun + Fries + L.Coleslaw + 2.5L Cola)', price: '80.00 AED', tag: 'FAMILY' },
        { name: 'Family Bucket (22 Pcs + 14 Bun + Fries + Coleslaw + 2L Cola)', price: '65.00 AED', tag: 'PARTY' },
        { name: 'Party Bucket (40 Pcs + 18 Bun + 1 L.Fries + L.Coleslaw + 2.5L Cola)', price: '110.00 AED', tag: 'PARTY' },
        { name: 'Party Meal (22 Pcs + Fries + Bun + Coleslaw + Cola)', price: '110.00 AED' },
        { name: 'Broasted Spicy (4 Pcs Chi. + Fries + Rocket Garlic)', price: '22.00 AED' },
        { name: 'Star Strips (11 Pcs + Bun + Fries + M.Coleslaw + Cola)', price: '42.00 AED' },
        { name: 'Strips Meal (3 Pcs Strips + Bun + Fries + Coleslaw + M.Cola)', price: '18.00 AED' },
        { name: 'Shrimps Meal (6 Pcs Shrimps + Bun + Fries + Coleslaw + Cola)', price: '30.00 AED' },
        { name: 'Fish Meal (4 Pcs Fish + Fries + Bun + Coleslaw + Cola)', price: '22.00 AED' },
      ],
    },
  ],
  porotta: [
    {
      title: 'Porotta Special',
      emoji: '🫓',
      items: [
        { name: 'Zinker Porotta', price: '11.00 AED' },
        { name: 'Mathafi Porotta', price: '12.00 AED' },
        { name: 'Francisco Porotta', price: '6.00 AED' },
        { name: 'Chilly Porotta', price: '5.00 AED' },
        { name: 'Oman Chips Porotta', price: '4.00 AED' },
        { name: 'Prawns Porotta', price: '6.00 AED' },
        { name: 'Hotdog Porotta', price: '5.00 AED' },
        { name: 'Omelette Porotta', price: '4.00 AED' },
        { name: 'Cheetos Porotta', price: '7.00 AED' },
        { name: 'Fillet Porotta', price: '6.00 AED' },
        { name: 'Nashif Chi. Porotta', price: '5.00 AED' },
        { name: 'Nashif Beef Porotta', price: '6.00 AED' },
        { name: 'Boiled Egg Porotta', price: '3.00 AED' },
        { name: 'Muska Porotta', price: '4.00 AED' },
        { name: 'Veg. Porotta', price: '4.00 AED' },
        { name: 'Cheese Porotta', price: '3.00 AED' },
        { name: 'Tikka Porotta', price: '6.00 AED' },
        { name: 'Nutella Porotta', price: '4.00 AED' },
        { name: 'FalaFil Porotta', price: '5.00 AED' },
        { name: 'Cajun Porotta', price: '6.00 AED' },
        { name: 'Kebab Porotta', price: '6.00 AED' },
        { name: 'Nuggets Porotta', price: '6.00 AED' },
        { name: 'Jumbo Prawns Porotta', price: '6.00 AED' },
        { name: 'Customer Choice Samoon/Porotta', price: '5.00 AED' },
      ],
    },
    {
      title: 'Wrap Sandwich',
      emoji: '🌯',
      items: [
        { name: 'Zinker Wrap', price: '12.00 AED' },
        { name: 'Mathafi Wrap', price: '13.00 AED' },
        { name: 'Chilly Willy Mirch', price: '18.00 AED' },
        { name: 'Chicken Fantasia', price: '18.00 AED' },
        { name: 'Tikka Wrap', price: '12.00 AED' },
        { name: 'Fillet Wrap', price: '12.00 AED' },
        { name: 'Jumbo Prawns', price: '13.00 AED' },
        { name: 'Crispy Prawns', price: '13.00 AED' },
        { name: 'Egg Wrap', price: '8.00 AED' },
        { name: 'Veg Wrap', price: '8.00 AED' },
        { name: 'Falafel Wrap', price: '10.00 AED' },
        { name: 'Nuggets Wrap', price: '12.00 AED' },
        { name: 'Hotdog Wrap', price: '11.00 AED' },
        { name: 'Chi. Lemon Wrap', price: '12.00 AED' },
        { name: 'Twister Wrap', price: '13.00 AED' },
        { name: 'Bahariya Wrap', price: '13.00 AED' },
        { name: 'Sheesh Tawook', price: '12.00 AED' },
        { name: 'Mega Fathoom', price: '12.00 AED' },
      ],
    },
  ],
  burger: [
    {
      title: 'Burger & Sandwich',
      emoji: '🍔',
      items: [
        { name: 'Khaleej Double Burger', price: '15.00 AED' },
        { name: 'Thighs Double Burger', price: '15.00 AED' },
        { name: 'Vegetable Burger', price: '8.00 AED' },
        { name: 'Zinker Burger', price: '12.00 AED' },
        { name: 'Jumbo Prawns Burger', price: '9.00 AED' },
        { name: 'Chi./Beef Burger', price: '7.00 AED' },
        { name: 'Cajun Burger', price: '9.00 AED' },
        { name: 'Double Burger', price: '15.00 AED' },
        { name: 'Mega Zinker Burger', price: '17.00 AED', tag: 'MEGA' },
        { name: 'Fish Burger', price: '9.00 AED' },
        { name: 'Tandoori Burger', price: '9.00 AED' },
        { name: 'Fillet Burger', price: '9.00 AED' },
        { name: 'Khaleej Burger', price: '10.00 AED' },
        { name: 'Special Burger', price: '12.00 AED' },
        { name: 'Spicy Fillet Burger', price: '10.00 AED' },
        { name: "Mama's Grilled Burger", price: '12.00 AED' },
        { name: 'Grilled Double Burger', price: '16.00 AED' },
        { name: 'Arabian Fillet Special', price: '13.00 AED' },
        { name: "Mama's Beef Special", price: '13.00 AED', tag: 'SIGNATURE' },
        { name: 'Zinker Fantasy Burger', price: '13.00 AED' },
        { name: 'Kentucky Burger', price: '11.00 AED' },
        { name: "Mama's Cousin Special", price: '12.00 AED' },
        { name: 'Royal Burger', price: '11.00 AED' },
        { name: 'Chipotle Crunchy Special', price: '11.00 AED' },
        { name: 'Big Chicken Burger', price: '10.00 AED' },
        { name: 'Burger Mushroom Fillet', price: '16.00 AED' },
      ],
    },
    {
      title: 'Club Sandwich',
      emoji: '🥪',
      items: [
        { name: 'Family Club (36/62/84)', price: '36.00 / 62.00 / 84.00 AED', tag: 'SHARING' },
        { name: 'Emarat Club', price: '13.00 AED' },
        { name: 'Special Club', price: '15.00 AED' },
        { name: 'Chi. & Beef Club', price: '13.00 AED' },
        { name: 'Mega Club', price: '14.00 AED' },
        { name: 'Zinker Club', price: '14.00 AED' },
        { name: 'Lulu Club', price: '13.00 AED' },
        { name: 'Veg. Club', price: '12.00 AED' },
        { name: 'Fish Club', price: '13.00 AED' },
        { name: 'Mamas Club', price: '28.00 AED', tag: 'SIGNATURE' },
      ],
    },
    {
      title: 'Combo Sandwich',
      emoji: '🥙',
      items: [
        { name: 'Butterfly Prawns Combo', price: '13.00 AED' },
        { name: 'MathFi Combo', price: '13.00 AED' },
        { name: 'Cheetos Combo', price: '13.00 AED' },
        { name: 'Zinker Prawns', price: '13.00 AED' },
        { name: 'Chipotle Crunchy', price: '13.00 AED' },
        { name: 'Tasty Chilly Combo', price: '9.00 AED' },
        { name: 'Chicken Lemon', price: '9.00 AED' },
        { name: 'Tikka Combo', price: '9.00 AED' },
        { name: 'Jumbo Prawns Combo', price: '9.00 AED' },
        { name: 'MathFi Combo', price: '10.00 AED' },
        { name: 'Zinker Combo', price: '10.00 AED' },
        { name: 'Bahariya Combo', price: '10.00 AED' },
        { name: 'Hotdog Combo', price: '9.00 AED' },
        { name: 'Tasty Chilly Combo', price: '9.00 AED' },
        { name: 'Chicken Fillet Combo', price: '9.00 AED' },
        { name: 'Cajun Combo', price: '9.00 AED' },
        { name: 'Kebab Combo', price: '9.00 AED' },
        { name: 'Nuggets Combo', price: '9.00 AED' },
        { name: 'Infinity Special', price: '20.00 AED', tag: 'SPECIAL' },
        { name: 'Kuku Arabic Spacial', price: '18.00 AED' },
      ],
    },
  ],
  drinks: [
    {
      title: 'Fresh Juice',
      emoji: '🍊',
      items: [
        { name: 'Mango', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Avocado', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Cocktail', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Orange', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Pomegranate', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Sweetmelon', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Pineapple', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Grape', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Papaya', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Guava', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Kiwi', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Strawberry', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Carrot', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Apple', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Watermelon', price: '7.00 / 9.00 / 11.00 AED' },
        { name: 'Chikoo', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Coconut Shake', price: '8.00 / 10.00 / 12.00 AED' },
        { name: 'Lemon Mint', price: '7.00 / 9.00 / 11.00 AED' },
        { name: 'Banana', price: '7.00 / 9.00 / 11.00 AED' },
      ],
    },
    {
      title: 'Crush Milk Shake',
      emoji: '🥤',
      items: [
        { name: 'Lotus Shake', price: '13.00 AED' },
        { name: 'Galaxy Shake', price: '13.00 AED' },
        { name: 'Bounty Shake', price: '13.00 AED' },
        { name: 'Nutella Shake', price: '13.00 AED' },
        { name: 'Twix Shake', price: '13.00 AED' },
        { name: 'Horlicks Shake', price: '13.00 AED' },
        { name: 'Mars Shake', price: '13.00 AED' },
        { name: 'Ferrero Shake', price: '13.00 AED' },
        { name: 'Snickers Shake', price: '13.00 AED' },
        { name: 'Oreo Shake', price: '13.00 AED' },
        { name: 'KitKat Shake', price: '13.00 AED' },
      ],
    },
    {
      title: 'Sarbath Special',
      emoji: '🫗',
      items: [
        { name: 'Kulukki Sarbath', price: '12.00 AED' },
        { name: 'Ginger Sarbath', price: '10.00 AED' },
        { name: 'Soda Sarbath', price: '10.00 AED' },
        { name: 'Milk Sarbath', price: '10.00 AED' },
        { name: 'Nannari Sarbath', price: '10.00 AED' },
        { name: 'Orange Lemon Sarbath', price: '8.00 / 10.00 AED' },
      ],
    },
    {
      title: 'Mojitos Special',
      emoji: '🍹',
      items: [
        { name: 'Lemon Mojito', price: '12.00 AED' },
        { name: 'Blue Lagoon', price: '12.00 AED' },
        { name: 'Strawberry', price: '12.00 AED' },
        { name: 'Passion Fruit', price: '12.00 AED' },
        { name: 'Watermelon', price: '12.00 AED' },
        { name: 'Mexicana', price: '12.00 AED' },
        { name: 'Blackberry Mojito', price: '12.00 AED' },
        { name: 'Green Apple Mojito', price: '12.00 AED' },
      ],
    },
    {
      title: 'Coffee & More',
      emoji: '☕',
      items: [
        { name: 'Frappuccino', price: '15.00 AED' },
        { name: 'Ice Mocha', price: '15.00 AED' },
        { name: 'Ice Coffee Latte', price: '15.00 AED' },
        { name: 'Cold Milk Strawberry', price: '15.00 AED' },
        { name: 'Butterscotch', price: '15.00 AED' },
        { name: 'Special Milk Shake', price: '13.00 AED' },
        { name: 'Avocado Special', price: '15.00 AED' },
        { name: 'Ice Cream', price: '9.00 / 12.00 AED' },
        { name: 'Burj Khalifa (Sundae)', price: '19.00 AED' },
        { name: 'Chocolate Devil (Sundae)', price: '19.00 AED' },
      ],
    },
    {
      title: 'Healthy Juice',
      emoji: '💚',
      items: [
        { name: 'Fresh Mint', price: '15.00 AED' },
        { name: 'Very Fine', price: '15.00 AED' },
        { name: 'By Five', price: '15.00 AED' },
        { name: 'Weight Burner', price: '15.00 AED' },
        { name: 'Power Booster', price: '15.00 AED' },
      ],
    },
  ],
};

const navCategories = [
  { key: 'breakfast', label: 'Breakfast', emoji: '🥞' },
  { key: 'biriyani', label: 'Biriyani', emoji: '🍛' },
  { key: 'chicken', label: 'Chicken', emoji: '🍗' },
  { key: 'beef', label: 'Beef', emoji: '🥩' },
  { key: 'mutton', label: 'Mutton', emoji: '🐑' },
  { key: 'seafood', label: 'Seafood', emoji: '🦞' },
  { key: 'veg', label: 'Veg & Egg', emoji: '🥦' },
  { key: 'rice', label: 'Rice & Kappa', emoji: '🍚' },
  { key: 'charcoal', label: 'Charcoal Grill', emoji: '🔥' },
  { key: 'shawarma', label: 'Shawarma', emoji: '🌯' },
  { key: 'chinese', label: 'Chinese', emoji: '🥢' },
  { key: 'broasted', label: 'Broasted', emoji: '🍗' },
  { key: 'porotta', label: 'Porotta & Wraps', emoji: '🫓' },
  { key: 'burger', label: 'Burger & Sandwich', emoji: '🍔' },
  { key: 'soup', label: 'Soup & Starters', emoji: '🍜' },
  { key: 'drinks', label: 'Drinks & Juice', emoji: '🥤' },
];

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#e9e8e4] last:border-0 hover:bg-[#fdc003]/5 transition-colors px-3 rounded-lg -mx-3">
      <div className="flex items-center gap-3 flex-1">
        <span className="text-[#2e2f2d] text-sm font-medium">{item.name}</span>
        {item.tag && (
          <span className="bg-[#fdc003]/20 text-[#755700] text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider whitespace-nowrap">
            {item.tag}
          </span>
        )}
      </div>
      <span className="text-[#755700] font-bold text-sm whitespace-nowrap ml-4">{item.price}</span>
    </div>
  );
}

function SectionBlock({ section }: { section: MenuSection }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#e9e8e4] overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#fdc003]/5 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div>
            <div className="font-bold text-[#2e2f2d] font-headline">{section.title}</div>
            {section.note && <div className="text-xs text-[#5b5c59] mt-0.5">{section.note}</div>}
          </div>
          <span className="text-xs text-[#5b5c59] bg-[#e9e8e4] px-2 py-0.5 rounded-full">
            {section.items.length} items
          </span>
        </div>
        {collapsed ? <ChevronDown size={18} className="text-[#5b5c59]" /> : <ChevronUp size={18} className="text-[#5b5c59]" />}
      </button>
      {!collapsed && (
        <div className="px-6 pb-4">
          {section.items.map((item) => (
            <MenuItemRow key={item.name} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Menu() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialCat = params.get('cat') || 'biriyani';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const cat = p.get('cat');
    if (cat && menuData[cat]) setActiveCategory(cat);
  }, [location.search]);

  const sections = menuData[activeCategory] || [];

  const filteredSections = search.trim()
    ? sections.map((s) => ({
      ...s,
      items: s.items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase())),
    })).filter((s) => s.items.length > 0)
    : sections;

  return (
    <div className="pt-24 min-h-screen organic-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        {/* Header */}
        <div className="py-10">
          <span className="text-[#755700] text-label-md tracking-widest uppercase font-bold block mb-2">FULL MENU</span>
          <h1 className="text-display-lg font-headline text-[#2e2f2d] mb-2">Our Menu</h1>
          <p className="text-[#5b5c59] text-sm">All prices VAT included · Free home delivery available</p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5b5c59]" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#e9e8e4] text-sm focus:outline-none focus:ring-2 focus:ring-[#fdc003] shadow-sm"
          />
        </div>

        {/* Category Nav */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          {navCategories.map((c) => (
            <button
              key={c.key}
              onClick={() => { setActiveCategory(c.key); setSearch(''); }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeCategory === c.key
                  ? 'bg-[#fdc003] text-[#3d2b00] shadow-md scale-105'
                  : 'bg-white text-[#5b5c59] border border-[#e9e8e4] hover:bg-[#f2f1ec]'
                }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Menu Sections */}
        <div className="space-y-4">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => (
              <SectionBlock key={section.title} section={section} />
            ))
          ) : (
            <div className="text-center py-20 text-[#5b5c59]">
              <div className="text-4xl mb-4">🔍</div>
              <p className="font-bold text-[#2e2f2d]">No items found</p>
              <p className="text-sm mt-1">Try a different search or category</p>
            </div>
          )}
        </div>

        {/* Bottom note */}
        <div className="mt-12 bg-[#fdc003]/10 rounded-2xl p-6 text-center">
          <p className="text-sm text-[#755700] font-bold mb-1">To Order or Reserve a Table</p>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {['028843213', '0502533213', '0504103213'].map((n) => (
              <a key={n} href={`tel:${n}`} className="bg-[#fdc003] text-[#3d2b00] px-4 py-2 rounded-full text-sm font-bold hover:bg-[#ecb200] transition-colors">
                {n}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
