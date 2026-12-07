const chai = {
    name: "masala chai",
    price: 20,
    isHot: true 
}

// {
//     name: string;
//     price: number;
//     isHot: boolean
// }

//diclaration obj type

let tea: {
    name: string;
    price: number;
    isHot: boolean
}

tea = {
    name: "ginger tea",
    price: 25,
    isHot: true
}

type Tea = {
    name: string;
    price: number;
    ingredients: string[]
}

const adarkChai: Tea = {
    name: "adrak chai",
    price: 15,
    ingredients: ["ginger", "tea leavs"]
}

type Cup = {size: string};
let smallCup: Cup = {size: "200ml"}

let bigCup = {size: "500ml", material: "steel"}

smallCup = bigCup

type Brew = {brewTime: number}
const coffee = {brewTime: 5, beans: "Arabica"}
const chaiBrew:Brew = coffee

type User = {
    username: string;
    password: string
}

const u: User = {
    username: "chaicode",
    password: "123"
}

type Item = {name: string, quantity: number}
type Address = {street: string, pin: number}

type order = {
    id: string;
    item: Item[];
    address: Address
}

// type Chai = {
//     name: string;
//     price: number;
//     isHot: boolean
// }

// const updateChai = (updates: Partial<Chai>) => {
//     console.log("updating chai with", updates);
// }

// updateChai({price: 25})
// updateChai({isHot: false})
// updateChai({})

type ChaiOrder = {
    name?:string;
    quantity?:number
}

const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order)
}

placeOrder({
    name: "Masala Chai",
    quantity: 2
})

type Chai = {
    name: String;
    price: number;
    isHot: boolean;
    ingredient: string[]
}

type BasicChaiInfo = Pick<Chai, "name" | "price">;
const chaiInfo: BasicChaiInfo = {
    name: "lemon Tea",
    price: 30
}

type ChaiNew = {
    name: String;
    price: number;
    isHot: boolean;
    secretIngredients: string;
};

type PublicChai = Omit<Chai, 
"secretIngredients">;