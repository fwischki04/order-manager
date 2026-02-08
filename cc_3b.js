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
stock: 4,
},
{
sku:"SKU-003",
name:"Pillow",
price: 59.99,
stock: 1,
},
{
sku:"SKU-004",
name:"Blue Paint",
price: 49.99,
stock: 439,
},
]
inventory.forEach(product => {console.log(`${product.sku} | ${product.name} | $${product.price} | Stock: ${product.stock}`);});

// Step 3: Manage Inventory Changes

inventory.push({
sku:"SKU-005",
name:"Carpet",
price: 22.99,
stock: 517,
})

let productRemoved = inventory.pop()
console.log(`Removed Product: ${productRemoved.name}`)
inventory[2].price = 44.99;
inventory[1].stock = 200;

// Step 4: Create and Process Orders

let Orders = [{
orderId: "A001",
items: [{
    sku: "SKU-002", qty: 5},
    {
    sku: "SKU-003", qty: 2}]
},
{
orderId: "A002",
items: [{
    sku: "SKU-001", qty: 100},
    {
    sku: "SKU-004", qty: 12}]
}

];

Orders.forEach((order) => {
    order.items.forEach((item) =>{
        inventory.forEach((product) =>
        {
            if (product.sku == item.sku){
                if (item.qty <= product.stock){
                    product.stock = product.stock - item.qty;
                    console.log(`Order Total: $${product.price * item.qty}`);
                }
                else{
                    console.log(`${product.name} Has Low Inventory`);
                }
    
            }
        });
    });
});

let totalInventoryValue = inventory.reduce((total, product) => total + (product.price * product.stock), 0);
console.log(`Total Inventory Value: $${totalInventoryValue.toFixed(2)}`);

let lowStockItems = inventory.filter((product) => {return product.stock <= 5;});
console.log(`Low Stock Items:`);
lowStockItems.forEach((product)=>
{
    console.log(`${product.name}`)
});

let priceList = inventory.map((product) => {return `${product.sku} — $${product.price.toFixed(2)}`;});
console.log(`Price List: ${priceList}`);