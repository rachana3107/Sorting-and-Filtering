const mongoose = require('mongoose');
const Product = require('./models/Product');

require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/advanced_filtering', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const sampleProducts = [
  { name: 'Laptop', category: 'Electronics', price: 1000, createdAt: new Date('2023-01-01') },
  { name: 'Phone', category: 'Electronics', price: 500, createdAt: new Date('2023-02-01') },
  { name: 'Book', category: 'Education', price: 20, createdAt: new Date('2023-03-01') },
  { name: 'Chair', category: 'Furniture', price: 150, createdAt: new Date('2023-04-01') },
  { name: 'Shirt', category: 'Clothing', price: 30, createdAt: new Date('2023-05-01') },
  { name: 'Tablet', category: 'Electronics', price: 300, createdAt: new Date('2023-06-01') },
  { name: 'Notebook', category: 'Education', price: 5, createdAt: new Date('2023-07-01') },
  { name: 'Desk', category: 'Furniture', price: 200, createdAt: new Date('2023-08-01') },
  { name: 'Pants', category: 'Clothing', price: 40, createdAt: new Date('2023-09-01') },
  { name: 'Headphones', category: 'Electronics', price: 100, createdAt: new Date('2023-10-01') },
  { name: 'Mouse', category: 'Electronics', price: 25, createdAt: new Date('2023-11-01') },
  { name: 'Keyboard', category: 'Electronics', price: 50, createdAt: new Date('2023-12-01') },
  { name: 'Monitor', category: 'Electronics', price: 200, createdAt: new Date('2024-01-01') },
  { name: 'Printer', category: 'Electronics', price: 150, createdAt: new Date('2024-02-01') },
  { name: 'Router', category: 'Electronics', price: 80, createdAt: new Date('2024-03-01') },
  { name: 'Webcam', category: 'Electronics', price: 60, createdAt: new Date('2024-04-01') },
  { name: 'Speaker', category: 'Electronics', price: 40, createdAt: new Date('2024-05-01') },
  { name: 'Microphone', category: 'Electronics', price: 70, createdAt: new Date('2024-06-01') },
  { name: 'Hard Drive', category: 'Electronics', price: 90, createdAt: new Date('2024-07-01') },
  { name: 'SSD', category: 'Electronics', price: 120, createdAt: new Date('2024-08-01') },
  { name: 'Graphics Card', category: 'Electronics', price: 300, createdAt: new Date('2024-09-01') },
  { name: 'Power Supply', category: 'Electronics', price: 100, createdAt: new Date('2024-10-01') },
  { name: 'Case', category: 'Electronics', price: 80, createdAt: new Date('2024-11-01') },
  { name: 'Cooler', category: 'Electronics', price: 50, createdAt: new Date('2024-12-01') },
  { name: 'RAM', category: 'Electronics', price: 80, createdAt: new Date('2025-01-01') },
  { name: 'Motherboard', category: 'Electronics', price: 150, createdAt: new Date('2025-02-01') },
  { name: 'CPU', category: 'Electronics', price: 200, createdAt: new Date('2025-03-01') },
  { name: 'Optical Drive', category: 'Electronics', price: 30, createdAt: new Date('2025-04-01') },
  { name: 'Flash Drive', category: 'Electronics', price: 20, createdAt: new Date('2025-05-01') },
  { name: 'Smartphone Case', category: 'Accessories', price: 15, createdAt: new Date('2025-06-01') },
  { name: 'Screen Protector', category: 'Accessories', price: 10, createdAt: new Date('2025-07-01') },
  { name: 'Cable', category: 'Accessories', price: 5, createdAt: new Date('2025-08-01') },
  { name: 'Adapter', category: 'Accessories', price: 25, createdAt: new Date('2025-09-01') },
  { name: 'Charger', category: 'Accessories', price: 20, createdAt: new Date('2025-10-01') },
  { name: 'Battery', category: 'Accessories', price: 30, createdAt: new Date('2025-11-01') },
  { name: 'Stand', category: 'Accessories', price: 40, createdAt: new Date('2025-12-01') },
  { name: 'Dock', category: 'Accessories', price: 50, createdAt: new Date('2025-01-15') },
  { name: 'Hub', category: 'Accessories', price: 35, createdAt: new Date('2025-02-15') },
  { name: 'Bag', category: 'Accessories', price: 60, createdAt: new Date('2025-03-15') },
  { name: 'Sleeve', category: 'Accessories', price: 25, createdAt: new Date('2025-04-15') },
  { name: 'Pen', category: 'Office', price: 2, createdAt: new Date('2025-05-15') },
  { name: 'Paper', category: 'Office', price: 10, createdAt: new Date('2025-06-15') },
  { name: 'Stapler', category: 'Office', price: 15, createdAt: new Date('2025-07-15') },
  { name: 'Tape', category: 'Office', price: 5, createdAt: new Date('2025-08-15') },
  { name: 'Clip', category: 'Office', price: 1, createdAt: new Date('2025-09-15') },
  { name: 'Envelope', category: 'Office', price: 3, createdAt: new Date('2025-10-15') },
  { name: 'Folder', category: 'Office', price: 5, createdAt: new Date('2025-11-15') },
  { name: 'Binder', category: 'Office', price: 8, createdAt: new Date('2025-12-15') },
  { name: 'Calculator', category: 'Office', price: 20, createdAt: new Date('2025-01-20') },
  { name: 'Lamp', category: 'Office', price: 25, createdAt: new Date('2025-02-20') },
  { name: 'Chair', category: 'Furniture', price: 150, createdAt: new Date('2025-03-20') },
  { name: 'Desk', category: 'Furniture', price: 200, createdAt: new Date('2025-04-20') },
  { name: 'Table', category: 'Furniture', price: 100, createdAt: new Date('2025-05-20') },
  { name: 'Shelf', category: 'Furniture', price: 80, createdAt: new Date('2025-06-20') },
  { name: 'Cabinet', category: 'Furniture', price: 120, createdAt: new Date('2025-07-20') },
  { name: 'Sofa', category: 'Furniture', price: 500, createdAt: new Date('2025-08-20') },
  { name: 'Bed', category: 'Furniture', price: 400, createdAt: new Date('2025-09-20') },
  { name: 'Mattress', category: 'Furniture', price: 300, createdAt: new Date('2025-10-20') },
  { name: 'Pillow', category: 'Furniture', price: 20, createdAt: new Date('2025-11-20') },
  { name: 'Blanket', category: 'Furniture', price: 30, createdAt: new Date('2025-12-20') },
];

const seedDB = async () => {
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log('Database seeded!');
  mongoose.connection.close();
};

seedDB().catch(console.error);
