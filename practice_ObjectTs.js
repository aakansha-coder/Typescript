"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai = {
    name: "masala chai",
    price: 20,
    isHot: true
};
// {
//     name: string;
//     price: number;
//     isHot: boolean
// }
//diclaration obj type
let tea;
tea = {
    name: "ginger tea",
    price: 25,
    isHot: true
};
const adarkChai = {
    name: "adrak chai",
    price: 15,
    ingredients: ["ginger", "tea leavs"]
};
let smallCup = { size: "200ml" };
let bigCup = { size: "500ml", material: "steel" };
smallCup = bigCup;
const coffee = { brewTime: 5, beans: "Arabica" };
const chaiBrew = coffee;
const u = {
    username: "chaicode",
    password: "123"
};
const placeOrder = (order) => {
    console.log(order);
};
placeOrder({
    name: "Masala Chai",
    quantity: 2
});
const chaiInfo = {
    name: "lemon Tea",
    price: 30
};
//# sourceMappingURL=practice_ObjectTs.js.map