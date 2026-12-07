function makeChai(type: string, cups: number) {
    console.log(`Making ${cups} cups of ${type}`);
}
makeChai("ginger tea", 4);

function createWebsite(type: string, web_name: string, index: number) {
    console.log(`Creating ${web_name} of the ${type}`);

}

createWebsite("Python devloper", "Aakansha associate", 45)

function getChaiPrice(): number {
    return 25
}

function makeOrder(order: string){
    if(!order) return null
    return order
}

function logChai(): void {
    //void krne se koi data type bhar nahi jata
    console.log("Chai is ready");
}

// function orderChai(type?: string) {
//}

function orderChai(type: string = "Masala"){

}

function createChai(order: {
 type: string;
 sugar: number;
 size: "small" | "large" | "medium"
}): number {
    return 5
}

//or

// function createTea(order: {
//  type: string;
//  sugar: number;
//  size: "small" | "large" | "medium"
// })  {
//     console.log("prepration");
// }

// createTea("small", 2);