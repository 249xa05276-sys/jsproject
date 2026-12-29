// SMART SHOPPING CART PROJECT

// Starter products
const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

// =================================
// LEVEL 01 - VIEW AND EXPLORE
// =================================

// TASK 1: Understand the dataset

console.log("\n--- TASK 1 ---");

console.log(products[0]);
console.log(products[0].name);
console.log(products.length + " products");

for (let p of products) {
    if (p.stock === 0) {
        console.log("Out of stock:", p.name);
    }
}


// TASK 2: Display all products

console.log("\n--- TASK 2 ---");

function displayProducts() {
    for (let p of products) {
        console.log(p.name + " - Rs." + p.price);
    }
}

displayProducts();


// TASK 3: Extract product names

console.log("\n--- TASK 3 ---");

function getProductNames() {
    let names = products.map(p => p.name);
    console.log(names);
}

getProductNames();


// TASK 4: Find affordable products

console.log("\n--- TASK 4 ---");

function filterByPrice(maxPrice) {
    let result = products.filter(p => p.price <= maxPrice);

    for (let p of result) {
        console.log(p.name + " - Rs." + p.price);
    }
}

filterByPrice(2000);


// =================================
// LEVEL 02 - SEARCH AND SELECT
// =================================

// TASK 5: Search by product ID

console.log("\n--- TASK 5 ---");

function findProduct(id) {
    return products.find(p => p.id === id);
}

let product = findProduct(3);

if (product) {
    console.log(product);
} else {
    console.log("Product not found");
}

product = findProduct(100);

if (product) {
    console.log(product);
} else {
    console.log("Product not found");
}


// TASK 6: Show products in stock

console.log("\n--- TASK 6 ---");

let available = products.filter(p => p.stock > 0);

for (let p of available) {
    console.log(p.name);
}


// TASK 7: Destructuring

console.log("\n--- TASK 7 ---");

// Object destructuring

for (let p of products) {
    const { name, price } = p;
    console.log(name + " - Rs." + price);
}

// Array destructuring

const [first, second] = products;

console.log("First two products:", first.name, second.name);


// =================================
// LEVEL 03 - CART AND CHECKOUT
// =================================

// TASK 8: Add products to cart

console.log("\n--- TASK 8 ---");

function addToCart(id) {
    let product = findProduct(id);

    if (product === undefined) {
        console.log("Product not found");
    }
    else if (product.stock === 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);


// TASK 9: Display cart

console.log("\n--- TASK 9 ---");

function displayCart() {
    cart.forEach(({ name, price }, index) => {
        console.log((index + 1) + ". " + name + " - Rs." + price);
    });
}

displayCart();


// TASK 10: Generate bill

console.log("\n--- TASK 10 ---");

function calculateTotal() {
    let total = 0;

    for (let item of cart) {
        total = total + item.price;
    }

    return total;
}

function generateBill() {
    let subtotal = calculateTotal();
    let discount = subtotal * 0.10;
    let finalTotal = subtotal - discount;

    console.log("Subtotal: Rs." + subtotal.toFixed(2));
    console.log("Discount (10%): Rs." + discount.toFixed(2));
    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

generateBill();


// =================================
// LEVEL 04 - INVENTORY PRACTICE
// =================================

// Create a fresh inventory for each task

function freshProducts() {
    return products.map(p => ({ ...p }));
}


// TASK 11: push()

console.log("\n--- TASK 11: PUSH ---");

let inventory = freshProducts();

inventory.push({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log(inventory.length + " products");
console.log("Last product:", inventory[inventory.length - 1].name);


// TASK 12: pop()

console.log("\n--- TASK 12: POP ---");

inventory = freshProducts();

let removed = inventory.pop();

console.log("Removed:", removed.name);
console.log(inventory.length + " products");


// TASK 13: unshift()

console.log("\n--- TASK 13: UNSHIFT ---");

inventory = freshProducts();

inventory.unshift({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log("First product:", inventory[0].name);
console.log(inventory.length + " products");


// TASK 14: shift()

console.log("\n--- TASK 14: SHIFT ---");

inventory = freshProducts();

removed = inventory.shift();

console.log("Removed:", removed.name);
console.log(inventory.length + " products");


// TASK 15: slice()

console.log("\n--- TASK 15: SLICE ---");

inventory = freshProducts();

let selected = inventory.slice(0, 3);

console.log(selected.map(p => p.name));
console.log("Original length:", inventory.length);


// TASK 16: splice()

console.log("\n--- TASK 16: SPLICE ---");

inventory = freshProducts();

removed = inventory.splice(2, 1);

console.log("Removed:", removed[0].name);
console.log(inventory.length + " products");


// TASK 17: for...in

console.log("\n--- TASK 17: FOR IN ---");

inventory = freshProducts();

let mouse = inventory.find(p => p.id === 2);

for (let key in mouse) {
    console.log(key + ": " + mouse[key]);
}


// TASK 18: map()

console.log("\n--- TASK 18: MAP ---");

inventory = freshProducts();

let discountedProducts = inventory.map(p => ({
    ...p,
    price: p.price * 0.90
}));

for (let p of discountedProducts) {
    console.log(p.name + ": Rs." + p.price);
}


// =================================
// OBJECT MANIPULATION CHALLENGE
// =================================

console.log("\n--- OBJECT MANIPULATION ---");

let newMouse = { ...mouse };

// Add category

newMouse.category = "Electronics";
console.log("After adding category:", newMouse);

// Update price

newMouse.price = 550;
console.log("After updating price:", newMouse);

// Delete category

delete newMouse.category;
console.log("After deleting category:", newMouse);


// =================================
// FINAL CHECK
// =================================

console.log("\n--- FINAL CHECK ---");

console.log("Total products:", products.length);
console.log("Cart items:", cart.length);

console.log("Mouse stock:", findProduct(2).stock);
console.log("Keyboard stock:", findProduct(3).stock);

console.log("Monitor stock:", findProduct(4).stock);
