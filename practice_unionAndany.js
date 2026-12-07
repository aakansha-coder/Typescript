"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let subs = '1M';
let apiRequest = 'pending';
let airlineSeat;
const orders = ['12', '20', '28', '42'];
let currentorder;
for (let order of orders) {
    if (order === '28') {
        currentorder = order;
        break;
    }
    currentorder = '11';
}
console.log(currentorder);
//# sourceMappingURL=practice_unionAndany.js.map