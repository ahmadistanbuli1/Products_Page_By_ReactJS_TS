import { v4 as uuid } from "uuid";
import type { IProduct } from "../interfaces";

export const productList: IProduct[] = [
  {
    id: uuid(),
    title: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation.",
    imageURL: "https://picsum.photos/seed/headphones/300",
    price: "59.99",
    colors: ["#000000", "#FFFFFF", "#1E90FF"], // Black, White, Blue
    category: {
      name: "Electronics",
      imageURL: "https://picsum.photos/seed/electronics/200"
    }
  },
  {
    id: uuid(),
    title: "Gaming Mouse",
    description: "Ergonomic gaming mouse with adjustable DPI and RGB lights.",
    imageURL: "https://picsum.photos/seed/mouse/300",
    price: "29.99",
    colors: ["#000000", "#FF0000"], // Black, Red
    category: {
      name: "Computers",
      imageURL: "https://picsum.photos/seed/computers/200"
    }
  },
  {
    id: uuid(),
    title: "Smart Watch",
    description: "Track your health and notifications seamlessly.",
    imageURL: "https://picsum.photos/seed/watch/300",
    price: "79.99",
    colors: ["#000000", "#C0C0C0"], // Black, Silver
    category: {
      name: "Wearables",
      imageURL: "https://picsum.photos/seed/wearables/200"
    }
  },
  {
    id: uuid(),
    title: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with blue switches.",
    imageURL: "https://picsum.photos/seed/keyboard/300",
    price: "45.99",
    colors: ["#000000", "#FFFFFF"], // Black, White
    category: {
      name: "Computers",
      imageURL: "https://picsum.photos/seed/computers2/200"
    }
  },
  {
    id: uuid(),
    title: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and long battery life.",
    imageURL: "https://picsum.photos/seed/speaker/300",
    price: "39.99",
    colors: ["#000000", "#1E90FF", "#808080"], // Black, Blue, Gray
    category: {
      name: "Electronics",
      imageURL: "https://picsum.photos/seed/electronics2/200"
    }
  },
  {
    id: uuid(),
    title: "Backpack",
    description: "Durable backpack for travel and study.",
    imageURL: "https://picsum.photos/seed/backpack/300",
    price: "19.99",
    colors: ["#000000", "#006400", "#000080"], // Black, DarkGreen, Navy
    category: {
      name: "Accessories",
      imageURL: "https://picsum.photos/seed/accessories/200"
    }
  },
  {
    id: uuid(),
    title: "Sunglasses",
    description: "UV-protected stylish sunglasses.",
    imageURL: "https://picsum.photos/seed/sunglasses/300",
    price: "14.99",
    colors: ["#000000", "#654321"], // Black, Brown
    category: {
      name: "Fashion",
      imageURL: "https://picsum.photos/seed/fashion/200"
    }
  }
];
