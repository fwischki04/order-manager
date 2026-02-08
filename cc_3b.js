// Step 2: Model the Inventory
let inventory = [
{
sku:"SKU-001",
name:"Zyn",
price: 6.99,
stock: 150,
},
{
sku:"SKU-002",
name:"Book",
price: 12.99,
stock: 67,
},
{
sku:"SKU-003",
name:"Pillow",
price: 59.99,
stock: 140,
},
{
sku:"SKU-004",
name:"Blue Paint",
price: 49.99,
stock: 439,
},
]
inventory.forEach(function (product) {console.log(`${product.sku} | ${product.name} | $${product.price} | Stock: ${product.stock}`);});

// Step 3: Manage Inventory Changes

inventory.push({
sku:"SKU-005",
name:"Carpet",
price: 22.99,
stock: 517,
})

let productRemoved = inventory.pop()
console.log(`Removed Product: ${productRemoved.name}`)
