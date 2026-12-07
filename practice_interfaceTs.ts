type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean;
};

function makeChai(order: ChaiOrder) {
    console.log(order);
}

function serveChai(order: ChaiOrder) {
    console.log(order);
}

type TeaRecipe = {
    water: number;
    milk: number;
}

// class MasalaChai implements TeaRecipe {
//     water = 100;
//     milk = 75;
// }

// toclear the err with 
// interface(equal sign nahi aata esme)

interface CupSize{
    size: "small" | "large"
} 

class Chai implements CupSize {
    size: "small" | "large" = "large";
}

// union 

type TeaType = "masala" | "ginger" | "lemon"

function orderChai(t: TeaType){
    console.log(t);
}

type BaseChai = {teaLeaves: number}
type Extra = {masala: number}

type MasalaChai = BaseChai & Extra

const cup: MasalaChai = {
    teaLeaves: 2,
    masala: 1
}

type User = {
    username: string;
    bio?: string
}

const u1: User = {username: "hitesh"}
const u2: User = {username: "hitesh", bio: "hitesh.ai"}

type Config = {
    readonly appName: string
    version: number
}

const cfg: Config = {
    appName : "Masterji",
    version: 1
}

// cfg.appName = "ChaiCode"