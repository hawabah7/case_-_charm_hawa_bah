/**
 * console-tasks.js
 * Case & Charm — Four required console practice tasks
 * These run immediately when the script loads.
 */

console.log("=== Case & Charm — Console Practice Tasks ===");

// ── Task 1: Log a greeting with the business name ──────────────────────────
console.log("Task 1: Business greeting");
console.log("Welcome to Case & Charm! 🎀 Aesthetic cases for every device.");

// ── Task 2: Inspect a product object ──────────────────────────────────────
console.log("Task 2: Product object inspection");
const featuredProduct = {
  id: "CC-001",
  name: "Bloom Series Case",
  price: 18.99,
  category: "phone",
  inStock: true,
  colors: ["blush pink", "lilac", "sage green"],
};
console.table(featuredProduct);
console.log("Colors available:", featuredProduct.colors.join(", "));

// ── Task 3: Array of products — loop and log ──────────────────────────────
console.log("Task 3: Loop through product list");
const products = [
  { name: "Bloom Series Case",    price: 18.99, category: "phone"     },
  { name: "Midnight Marble Case", price: 21.99, category: "phone"     },
  { name: "Petal iPad Folio",     price: 34.99, category: "ipad"      },
  { name: "Aurora Laptop Skin",   price: 27.99, category: "laptop"    },
  { name: "Star Charm Keyring",   price:  9.99, category: "accessory" },
];
products.forEach((p, i) => {
  console.log(`${i + 1}. [${p.category.toUpperCase()}] ${p.name} — $${p.price.toFixed(2)}`);
});

// ── Task 4: Simple calculation — total stock value ─────────────────────────
console.log("Task 4: Total catalogue value");
const totalValue = products.reduce((sum, p) => sum + p.price, 0);
console.log(`Combined price of all listed products: $${totalValue.toFixed(2)}`);
const avgPrice = totalValue / products.length;
console.log(`Average product price: $${avgPrice.toFixed(2)}`);

console.log("=== End of console tasks ===");

/**
 * Bug note (required by assignment):
 * During development, calling console.table() on an array that contained
 * undefined entries caused "Cannot read properties of undefined" in the loop.
 * Found the cause using the Sources panel breakpoint at the forEach line —
 * a stray comma in the array literal had created a sparse entry.
 * Fix: removed the extra comma.
 */
