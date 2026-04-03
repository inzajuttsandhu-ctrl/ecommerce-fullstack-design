const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  // SECTION 1: DEALS & OFFERS (Top Row - 5 items)
  { title: 'Smart watches', description: 'Tech deals', price: 199.99, category: 'Deals', imageURL: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200', discount: '-25%', isDeal: true, isRecommended: false },
  { title: 'Laptops', description: 'Tech deals', price: 899.00, category: 'Deals', imageURL: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=200', discount: '-15%', isDeal: true, isRecommended: false },
  { title: 'GoPro cameras', description: 'Tech deals', price: 399.00, category: 'Deals', imageURL: '/images/gopro.png', discount: '-40%', isDeal: true, isRecommended: false },
  { title: 'Headphones', description: 'Tech deals', price: 149.00, category: 'Deals', imageURL: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200', discount: '-25%', isDeal: true, isRecommended: false },
  { title: 'Canon cameras', description: 'Tech deals', price: 1200.00, category: 'Deals', imageURL: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200', discount: '-25%', isDeal: true, isRecommended: false },

  // SECTION 2: HOME & OUTDOOR (8 items)
  { title: 'Soft chairs', description: 'Home comfort', price: 19.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Sofa & chair', description: 'Home comfort', price: 19.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Kitchen dishes', description: 'Home dining', price: 19.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Kitchen mixer', description: 'Home kitchen', price: 100.00, category: 'Home & Office', imageURL: '/images/kitchen_mixer.png', isRecommended: false },
  { title: 'Blenders', description: 'Home kitchen', price: 39.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Home appliance', description: 'Home utility', price: 19.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1520970014086-2208d157c9e2?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Coffee maker', description: 'Home luxury', price: 10.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1520970014086-2208d157c9e2?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Home plant', description: 'Home decor', price: 19.00, category: 'Home & Office', imageURL: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400', isRecommended: false },

  // SECTION 3: CONSUMER ELECTRONICS (8 items)
  { title: 'Smart watches', description: 'Fitness Tracker', price: 10.30, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1546868871-70c122469d8b?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Canon camera', description: 'HD Photography', price: 9.99, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Gaming headset', description: 'Pro Audio', price: 8.99, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Gold smartwatch', description: 'Luxury Wear', price: 40.30, category: 'Electronics', imageURL: '/images/gold_smartwatch.png', isRecommended: false },
  { title: 'Electric kettle', description: 'Fast Boil', price: 80.95, category: 'Electronics', imageURL: '/images/electric_kettle.png', isRecommended: false },
  { title: 'Smart watches', description: 'Modern Gadget', price: 49.00, category: 'Electronics', imageURL: '/images/smart_watch.png', isRecommended: false },
  { title: 'Cameras', description: 'Digital Camera', price: 890.00, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400', isRecommended: false },
  { title: 'Headphones', description: 'White Series', price: 15.00, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400', isRecommended: false },

  // SECTION 4: RECOMMENDED ITEMS (Clothing & Fashion - 10 items)
  { title: 'T-shirt for men', description: 'Clean Cotton Polo', price: 10.30, category: 'Clothing', imageURL: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Smart watches', description: 'Rugged GPS Watch', price: 10.30, category: 'Electronics', imageURL: '/images/smart_watch.png', isRecommended: true },
  { title: 'Winter coat', description: 'Heavy Fur Parka', price: 12.50, category: 'Clothing', imageURL: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Denim bag', description: 'Unisex travel', price: 34.00, category: 'Accessories', imageURL: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Leather wallet', description: 'RFID Protective', price: 99.00, category: 'Accessories', imageURL: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Canon camera', description: '4K Pro Capture', price: 9.99, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Gaming headset', description: 'Gaming Hub Pro', price: 8.99, category: 'Electronics', imageURL: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Sport watch', description: 'Active Wearable', price: 10.30, category: 'Electronics', imageURL: '/images/gold_smartwatch.png', isRecommended: true },
  { title: 'Blue wallet', description: 'Minimalist Bifold', price: 10.30, category: 'Accessories', imageURL: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400', isRecommended: true },
  { title: 'Travel Backpack', description: 'Adventure Pack', price: 80.95, category: 'Accessories', imageURL: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400', isRecommended: true }
];

const seedDB = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/alibaba-clone';
    await mongoose.connect(MONGODB_URI);
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('FINAL Refined Seeding successful with optimized asset mapping!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
