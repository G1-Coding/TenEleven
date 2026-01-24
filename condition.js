let code = 1001;
let name = "Vital";
let qty = 5;
let price = 2;
let total = price * qty;
let discount = 0;
let payment = 0;

if(total >= 1 && total <= 10) {
    discount = 10;
} else if(total > 10 && total <= 20) {
    discount = 20;
} else if(total > 20 && total <= 30) {
    discount = 30;
} else if(total > 30 && total <= 40) {
    discount = 40;
}

payment = total - ((total * discount) / 100);

console.log("Product Code     : ",code);
console.log("Product Name     : ",name);
console.log("Product Quantity : ",qty);
console.log("product Price    : ",price);
console.log("Total            : ",total+"$");
console.log("Discount         : ",discount+"%");
console.log("Payment          : ",payment+"$");


