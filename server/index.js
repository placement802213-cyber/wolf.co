const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Database Simulation
const PRODUCTS = [
  // --- JACKETS ---
  { 
    id: 101, 
    category: 'jackets', 
    name: 'The Classic Biker', 
    price: 495, 
    img: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop', 
    tag: 'Best Seller' 
  },
  { 
    id: 102, 
    category: 'jackets', 
    name: 'Velvet Suede Bomber', 
    price: 595, 
    img: 'https://images.unsplash.com/photo-1551028919-383718bccf3b?q=80&w=800&auto=format&fit=crop', 
    tag: 'Exclusive' 
  },
  { 
    id: 103, 
    category: 'jackets', 
    name: 'Cafe Racer', 
    price: 520, 
    img: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
  { 
    id: 104, 
    category: 'jackets', 
    name: 'Suede Trucker', 
    price: 480, 
    img: 'https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?q=80&w=800&auto=format&fit=crop', 
    tag: 'Limited' 
  },
  { 
    id: 105, 
    category: 'jackets', 
    name: 'Quilted Shoulder Moto', 
    price: 550, 
    img: 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
  { 
    id: 106, 
    category: 'jackets', 
    name: 'Shearling Aviator', 
    price: 895, 
    img: 'https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },

  // --- BELTS ---
  { 
    id: 201, 
    category: 'belts', 
    name: 'Classic Black Leather Belt', 
    price: 79, 
    img: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=800&auto=format&fit=crop', 
    tag: 'Essential' 
  },
  { 
    id: 202, 
    category: 'belts', 
    name: 'Cognac Braided Belt', 
    price: 89, 
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
  { 
    id: 203, 
    category: 'belts', 
    name: 'Reversible Brown/Black', 
    price: 95, 
    img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop', 
    tag: 'Versatile' 
  },
  { 
    id: 204, 
    category: 'belts', 
    name: 'Statement Silver Buckle', 
    price: 99, 
    img: 'https://images.unsplash.com/photo-1519069150170-4a82dc2667d4?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
  { 
    id: 205, 
    category: 'belts', 
    name: 'Vintage Tooled Belt', 
    price: 110, 
    img: 'https://images.unsplash.com/photo-1616196728227-897db6746437?q=80&w=800&auto=format&fit=crop', 
    tag: 'Limited' 
  },

  // --- SHOES ---
  { 
    id: 301, 
    category: 'shoes', 
    name: 'Chelsea Black Boots', 
    price: 185, 
    img: 'https://images.unsplash.com/photo-1608256246200-53e635b5b69f?q=80&w=800&auto=format&fit=crop', 
    tag: 'Best Seller' 
  },
  { 
    id: 302, 
    category: 'shoes', 
    name: 'Casual Brown Loafers', 
    price: 155, 
    img: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
  { 
    id: 303, 
    category: 'shoes', 
    name: 'Desert Tan Chelsea', 
    price: 165, 
    img: 'https://images.unsplash.com/photo-1628253747716-0c4f5c90fdda?q=80&w=800&auto=format&fit=crop', 
    tag: 'New' 
  },
  { 
    id: 304, 
    category: 'shoes', 
    name: 'Sleek Oxford Dress Shoe', 
    price: 195, 
    img: 'https://images.unsplash.com/photo-1481729379561-2462698c204e?q=80&w=800&auto=format&fit=crop', 
    tag: 'Formal' 
  },
  { 
    id: 305, 
    category: 'shoes', 
    name: 'Lace-up Moto Boots', 
    price: 205, 
    img: 'https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
  { 
    id: 306, 
    category: 'shoes', 
    name: 'Formal Leather Derby', 
    price: 210, 
    img: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop', 
    tag: null 
  },
];

let ORDERS = [];

// GET /api/products
app.get('/api/products', (req, res) => {
  res.json(PRODUCTS);
});

// POST /api/orders
app.post('/api/orders', (req, res) => {
  const order = req.body;
  // Basic validation
  if (!order || !order.items) {
    return res.status(400).json({ error: 'Invalid order data' });
  }
  
  const newOrder = {
    ...order,
    id: `WL-${Math.floor(Math.random() * 1000000)}`,
    status: 'received',
    createdAt: new Date()
  };
  
  ORDERS.push(newOrder);
  console.log('New Order Received:', newOrder.id);
  
  res.status(201).json(newOrder);
});

app.listen(port, () => {
  console.log(`Wolf Leathers Backend running at http://localhost:${port}`);
});