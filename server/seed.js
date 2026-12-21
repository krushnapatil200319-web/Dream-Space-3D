require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Space = require('./models/Space');
const RoomDesign = require('./models/RoomDesign');

const sampleSpaces = [
  {
    title: 'Sunlit Japandi Living Sanctuary',
    description: 'Warm oak millwork, low-profile linen seating, and soft indirect lighting.',
    roomType: 'Living Room',
    style: 'Japandi',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    estimatedBudget: 4850,
    areaSqFt: 420,
    colorPalette: ['#F3EFEA', '#C8B8A6', '#6E5E4F', '#2C2A29'],
    designerName: 'Aarav Mehta Studio',
    likesCount: 42,
  },
  {
    title: 'Nordic Warmth Primary Bedroom',
    description: 'Organic cotton bedding, walnut nightstands, and sheer light-filtering curtains.',
    roomType: 'Bedroom',
    style: 'Scandinavian',
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    estimatedBudget: 3600,
    areaSqFt: 310,
    colorPalette: ['#FAF9F6', '#D9CFC1', '#8C7A6B', '#4A4E4D'],
    designerName: 'Elena Lindqvist',
    likesCount: 38,
  },
  {
    title: 'Sculptural Minimalist Kitchen',
    description: 'Handleless matte cabinetry paired with a monolithic veined quartz island.',
    roomType: 'Kitchen',
    style: 'Minimalist',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
    estimatedBudget: 9800,
    areaSqFt: 280,
    colorPalette: ['#FFFFFF', '#E6E2DC', '#9C8D7E', '#3A3A3A'],
    designerName: 'Studio Kora',
    likesCount: 54,
  },
  {
    title: 'Focus-First Creative Home Office',
    description: 'Walnut desk, acoustic wood slats, potted greenery, and ergonomic seating.',
    roomType: 'Home Office',
    style: 'Modern',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80',
    estimatedBudget: 2450,
    areaSqFt: 165,
    colorPalette: ['#EDEAE4', '#A47551', '#3B4D3B', '#222222'],
    designerName: 'Nikhil Rao Interiors',
    likesCount: 29,
  },
  {
    title: 'Boho Terracotta Dining Room',
    description: 'Solid teak dining table, rattan pendant lighting, and warm terracotta accents.',
    roomType: 'Dining',
    style: 'Bohemian',
    imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    estimatedBudget: 4100,
    areaSqFt: 240,
    colorPalette: ['#F7EFE5', '#C97B63', '#8D5524', '#3E4E50'],
    designerName: 'Maya Deshmukh',
    likesCount: 31,
  },
  {
    title: 'Urban Industrial Loft Lounge',
    description: 'Cognac leather seating, black steel shelving, and layered neutral rugs.',
    roomType: 'Living Room',
    style: 'Industrial',
    imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    estimatedBudget: 5600,
    areaSqFt: 540,
    colorPalette: ['#D9CFC7', '#9B5A3C', '#4B4B4B', '#1C1C1C'],
    designerName: 'Lucas Sterling',
    likesCount: 35,
  },
];

const sampleDesigns = [
  {
    name: 'Warm Japandi Living Room',
    roomType: 'Living Room',
    style: 'Japandi',
    roomConfig: { width: 10, depth: 8, wallColor: '#F3EFEA', floorColor: '#C9B190' },
    items: [
      { uid: 'r1', type: 'rug', name: 'Woven Jute Rug', category: 'Decor', price: 320, position: [0, 0, 0.2], rotationY: 0, scale: 1.1, color: '#D8CCB8' },
      { uid: 's1', type: 'sofa', name: 'Linen 3-Seater Sofa', category: 'Seating', price: 1450, position: [0, 0, -1.6], rotationY: 0, scale: 1, color: '#EAE2D6' },
      { uid: 't1', type: 'coffee_table', name: 'Oak Coffee Table', category: 'Tables', price: 420, position: [0, 0, 0.1], rotationY: 0, scale: 1, color: '#B08A60' },
      { uid: 'a1', type: 'armchair', name: 'Terracotta Accent Chair', category: 'Seating', price: 540, position: [-2.6, 0, 0.4], rotationY: 55, scale: 1, color: '#B86B4E' },
      { uid: 'tv1', type: 'tv_unit', name: 'Walnut Media Console', category: 'Storage', price: 680, position: [0, 0, 2.9], rotationY: 180, scale: 1, color: '#6E5039' },
      { uid: 'l1', type: 'lamp', name: 'Arc Floor Lamp', category: 'Lighting', price: 210, position: [2.2, 0, -1.7], rotationY: 0, scale: 1, color: '#2F2D2A' },
      { uid: 'p1', type: 'plant', name: 'Fiddle Leaf Fig', category: 'Decor', price: 120, position: [-3.4, 0, -2.5], rotationY: 0, scale: 1.1, color: '#4E6E4E' },
      { uid: 'b1', type: 'bookshelf', name: 'Open Oak Bookshelf', category: 'Storage', price: 490, position: [3.6, 0, -2.8], rotationY: 0, scale: 1, color: '#9C7A54' },
      { uid: 'w1', type: 'wall_art', name: 'Abstract Canvas Print', category: 'Decor', price: 180, position: [0, 2.1, -3.92], rotationY: 0, scale: 1.1, color: '#C06C4E' },
    ],
  },
  {
    name: 'Serene Nordic Bedroom',
    roomType: 'Bedroom',
    style: 'Scandinavian',
    roomConfig: { width: 9, depth: 7.5, wallColor: '#F7F5F2', floorColor: '#D6C3A5' },
    items: [
      { uid: 'bd1', type: 'bed', name: 'Platform Queen Bed', category: 'Furniture', price: 1350, position: [0, 0, -1.4], rotationY: 0, scale: 1, color: '#C9BFB2' },
      { uid: 'st1', type: 'side_table', name: 'Oak Nightstand L', category: 'Tables', price: 220, position: [-1.85, 0, -2.2], rotationY: 0, scale: 1, color: '#B08D68' },
      { uid: 'st2', type: 'side_table', name: 'Oak Nightstand R', category: 'Tables', price: 220, position: [1.85, 0, -2.2], rotationY: 0, scale: 1, color: '#B08D68' },
      { uid: 'wd1', type: 'wardrobe', name: 'Matte White Wardrobe', category: 'Storage', price: 980, position: [3.2, 0, 0.5], rotationY: -90, scale: 1, color: '#E8E4DE' },
      { uid: 'rg1', type: 'rug', name: 'Soft Wool Rug', category: 'Decor', price: 280, position: [0, 0, -0.3], rotationY: 0, scale: 1, color: '#DED7CC' },
      { uid: 'lp1', type: 'lamp', name: 'Warm Floor Lamp', category: 'Lighting', price: 190, position: [-2.8, 0, -2.3], rotationY: 0, scale: 1, color: '#33312E' },
      { uid: 'pl1', type: 'plant', name: 'Olive Tree Pot', category: 'Decor', price: 135, position: [-3.2, 0, 2.2], rotationY: 0, scale: 1, color: '#586F52' },
    ],
  },
  {
    name: 'Modern Dining & Gather Space',
    roomType: 'Dining',
    style: 'Modern',
    roomConfig: { width: 9.5, depth: 7.5, wallColor: '#EFECE6', floorColor: '#B89572' },
    items: [
      { uid: 'dt1', type: 'dining_table', name: 'Solid Teak Dining Table', category: 'Tables', price: 1290, position: [0, 0, 0], rotationY: 0, scale: 1, color: '#8F6847' },
      { uid: 'ch1', type: 'chair', name: 'Dining Chair 1', category: 'Seating', price: 195, position: [-0.9, 0, -1.05], rotationY: 0, scale: 1, color: '#4B5A4D' },
      { uid: 'ch2', type: 'chair', name: 'Dining Chair 2', category: 'Seating', price: 195, position: [0.9, 0, -1.05], rotationY: 0, scale: 1, color: '#4B5A4D' },
      { uid: 'ch3', type: 'chair', name: 'Dining Chair 3', category: 'Seating', price: 195, position: [-0.9, 0, 1.05], rotationY: 180, scale: 1, color: '#4B5A4D' },
      { uid: 'ch4', type: 'chair', name: 'Dining Chair 4', category: 'Seating', price: 195, position: [0.9, 0, 1.05], rotationY: 180, scale: 1, color: '#4B5A4D' },
      { uid: 'bs1', type: 'bookshelf', name: 'Display Cabinet', category: 'Storage', price: 540, position: [0, 0, -3.2], rotationY: 0, scale: 1.05, color: '#6E5039' },
      { uid: 'pl2', type: 'plant', name: 'Corner Monstera', category: 'Decor', price: 110, position: [-3.5, 0, -2.5], rotationY: 0, scale: 1.15, color: '#436345' },
      { uid: 'rg2', type: 'rug', name: 'Textured Dining Rug', category: 'Decor', price: 360, position: [0, 0, 0], rotationY: 0, scale: 1.25, color: '#CFC4B4' },
    ],
  },
];

const seed = async () => {
  await connectDB();

  let demoUser = await User.findOne({ email: 'demo@dreamspace.app' });
  if (!demoUser) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('dream1234', salt);
    demoUser = await User.create({
      name: 'Demo Designer',
      email: 'demo@dreamspace.app',
      password: hashedPassword,
      role: 'designer',
    });
    console.log('Created demo user: demo@dreamspace.app / dream1234');
  }

  await Space.deleteMany({});
  await Space.insertMany(sampleSpaces.map((s) => ({ ...s, author: demoUser._id })));

  await RoomDesign.deleteMany({});
  await RoomDesign.insertMany(
    sampleDesigns.map((d) => ({
      ...d,
      estimatedTotal: d.items.reduce((sum, i) => sum + i.price, 0),
      author: demoUser._id,
      isPublic: true,
    }))
  );

  console.log(`Seeded ${sampleSpaces.length} spaces and ${sampleDesigns.length} 3D room designs.`);
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
