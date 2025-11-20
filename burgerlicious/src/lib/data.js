// Temporary in-memory mock data for development

export const mockUsers = [
  // default user for testing
  {
    id: "u_1",
    name: "Test User",
    email: "test@burgerhub.dev",
    // bcrypt hash for password "password123"
    password: "$2a$10$F9C3HkqYUvLQbRilwE6RneS7tcpyJ1qzpWJmKJgO0b9H0xqH3gYyK",
    addresses: [
      { id: "addr_1", label: "Home", line1: "123 Burger St", city: "Pattyville" },
    ],
  },
];

export const mockFoodData = [
  { id: "f_1", name: "Classic Burger", price: 8.99, image: "/Images/burger1.jpg", category: "Burgers" },
  { id: "f_2", name: "Cheese Burger", price: 9.49, image: "/Images/burger2.jpg", category: "Burgers" },
  { id: "f_3", name: "Veggie Burger", price: 7.99, image: "/Images/burger3.jpg", category: "Vegetarian" },
];

export const mockCategories = [
  { id: "c_1", name: "Burgers", icon: "🍔" },
  { id: "c_2", name: "Sides", icon: "🍟" },
  { id: "c_3", name: "Drinks", icon: "🥤" },
];

export const mockOrderHistory = [
  { id: "o_1", items: ["Classic Burger", "Fries"], total: 12.98, status: "Delivered", date: "2025-11-18" },
  { id: "o_2", items: ["Cheese Burger"], total: 9.49, status: "Delivered", date: "2025-11-19" },
];

export const mockActiveOrder = { id: "o_3", items: ["Veggie Burger"], total: 7.99, status: "Preparing", eta: "15 mins" };