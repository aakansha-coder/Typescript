let subs: number | string = '1M'

let apiRequest: 'pending' | 'success' | 'error' = 'pending'

let airlineSeat: 'aisle'

const orders = ['12', '20', '28', '42'];

let currentorder: string | undefined;

for(let order of orders){
    if(order === '28'){
        currentorder = order
        break;
    }
    currentorder = '11';
}

console.log(currentorder);