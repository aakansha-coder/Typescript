function getChai(kind: string | number) {
    if (typeof kind === "string"){
        return `Making ${kind} chai...`;
    }
    return `Chai order: ${kind}`;
}

function serveChai(msg?: string){
    if(msg){
        return `Serving ${msg}`
    }
    return `Serving default masala chai`;
}

function orderChai(size: "small" | "medium" | "large" | number){
    if(size === "small") {
        return `small cutting chai...`
    }
    if(size === "large") {
        return `make extra chai..`
    }

    return `chai order #${size}`
}

class kulhadChai{
    serve(){
        return `Serving kulhad Chai`
    }
}
class Cutting{
    serve(){
        return `Serving cutting Chai`
    }
}

function serve(chai: kulhadChai | Cutting) {
    if(chai instanceof kulhadChai) {
        return chai.serve();
    }
}

type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder(obj:any):obj is ChaiOrder{
    return(
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"   
    )
}

function serveOrder(item:ChaiOrder | string) {
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar}
        sugar`
    }
    return `Serving custom chai: ${item}`
}

type MasalaChai = {type: "masala"; spicelevel: number};
type GingerChai = {type: "ginger"; amount: number};
type ElachiChai = {type: "elachi"; aroma: number};

type Chai = MasalaChai | GingerChai | ElachiChai

function MakeChai(order: Chai){
    switch (order.type) {
        case "masala":
            return "masala chai"
            break;
        case "ginger":
            return "Ginger Chai"
            break;
        case "elachi":
            return "elachi chai"
            break;
    }
}

function brew(order: MasalaChai | GingerChai) {
    if("spicelevel" in order) {
        //
    }
}

function isStringArray(arr: unknown): arr is string[] {
return Array.isArray(arr) && arr.every(item => typeof item === "string");
}