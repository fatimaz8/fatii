const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },
      { name: "Мышь", price: 1500, quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол", price: 1000, quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },
      { name: "Монитор", price: 12000, quantity: 1 }
    ]
  }
];
let totalIncome = 0;
let maxSum = 0;
let bestCustomer = "";
let products = {};
for (let i = 0; i < orders.length; i++) {
  let order = orders[i];
  let orderSum = 0;
  
  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];
    let price = item.price * item.quantity;
    orderSum += price;
    if (products[item.name]) {
      products[item.name] += item.quantity;
    } else {
      products[item.name] = item.quantity;
    }
  }
  console.log("Заказ клиента " + order.customer + ": " + orderSum + " сом");
  totalIncome += orderSum;
  if (orderSum > maxSum) {
    maxSum = orderSum;
    bestCustomer = order.customer;
  }
}
console.log("Общий доход: " + totalIncome + " сом");
console.log("Самый дорогой заказ сделал: " + bestCustomer);
console.log("Проданные товары:");
for (let name in products) {
  console.log(name + ": " + products[name] + " шт");
}
let maxCount = 0;
let popularProduct = "";
for (let name in products) {
  if (products[name] > maxCount) {
    maxCount = products[name];
    popularProduct = name;
  }
}
console.log("Самый популярный товар: " + popularProduct);