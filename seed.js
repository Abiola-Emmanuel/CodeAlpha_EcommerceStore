import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";

const img = (seed) => `https://picsum.photos/seed/${seed}/600/600`;

const products = [
  // Audio
  { name: "Pulse Wireless Earbuds", description: "True wireless earbuds with 24-hour battery life, touch controls and a compact charging case.", price: 24500, category: "Audio", stock: 40, image: img("pulse-earbuds") },
  { name: "Orbit ANC Headphones", description: "Over-ear Bluetooth headphones with active noise cancelling and 35-hour playtime.", price: 68000, category: "Audio", stock: 15, image: img("orbit-headphones") },
  { name: "Cube Bluetooth Speaker", description: "Portable waterproof speaker with deep bass and 12 hours of playback.", price: 28000, category: "Audio", stock: 25, image: img("cube-speaker") },
  { name: "Studio Wired Headset", description: "Comfortable wired headset with a noise-reducing microphone for calls and gaming.", price: 14500, category: "Audio", stock: 30, image: img("studio-headset") },

  // Computing
  { name: "75% Mechanical Keyboard", description: "Compact hot-swappable mechanical keyboard with RGB backlight and a tactile typing feel.", price: 38000, category: "Computing", stock: 18, image: img("mech-keyboard") },
  { name: "Ergonomic Wireless Mouse", description: "Silent-click wireless mouse with adjustable DPI and a rechargeable battery.", price: 12500, category: "Computing", stock: 35, image: img("ergo-mouse") },
  { name: "Aluminium Laptop Stand", description: "Foldable stand that raises your laptop to eye level and keeps it cool.", price: 16000, category: "Computing", stock: 22, image: img("laptop-stand") },
  { name: "7-in-1 USB-C Hub", description: "HDMI, USB 3.0, SD card reader and 100W pass-through charging in one slim hub.", price: 19500, category: "Computing", stock: 3, image: img("usbc-hub") },
  { name: "1080p HD Webcam", description: "Full HD webcam with auto light correction and a built-in microphone.", price: 26000, category: "Computing", stock: 12, image: img("hd-webcam") },

  // Power
  { name: "20,000mAh Power Bank", description: "High-capacity power bank with fast charging and dual USB output.", price: 22000, category: "Power", stock: 45, image: img("powerbank-20k") },
  { name: "65W GaN Fast Charger", description: "Compact GaN wall charger that can power a laptop, tablet and phone.", price: 17500, category: "Power", stock: 28, image: img("gan-charger") },
  { name: "Braided USB-C Cable (2m)", description: "Durable braided cable that supports fast charging and data transfer.", price: 4500, category: "Power", stock: 80, image: img("usbc-cable") },
  { name: "10,000mAh Slim Power Bank", description: "Pocket-sized power bank, thin enough to slip into any bag.", price: 14000, category: "Power", stock: 0, image: img("powerbank-slim") },

  // Smart Devices
  { name: "Fitness Smartwatch", description: "Heart-rate, sleep and step tracking with a bright display and 7-day battery.", price: 42000, category: "Smart Devices", stock: 14, image: img("fitness-watch") },
  { name: "Smart Wi-Fi Plug", description: "Control any appliance from your phone and set schedules from anywhere.", price: 9500, category: "Smart Devices", stock: 2, image: img("smart-plug") },
  { name: "RGB Smart LED Bulb", description: "Wi-Fi bulb with millions of colours and dimming, controlled from an app.", price: 7500, category: "Smart Devices", stock: 50, image: img("smart-bulb") },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();