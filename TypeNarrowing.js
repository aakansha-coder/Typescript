"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getChai(kind) {
    if (typeof kind === "string") {
        return `Making ${kind} chai...`;
    }
    return `Chai order: ${kind}`;
}
function serveChai(msg) {
    if (msg) {
        return `Serving ${msg}`;
    }
    return `Serving default masala chai`;
}
function orderChai(size) {
    if (size === "small") {
        return `small cutting chai...`;
    }
    if (size === "large") {
        return `make extra chai..`;
    }
    return `chai order #${size}`;
}
class kulhadChai {
    serve() {
        return `Serving kulhad Chai`;
    }
}
class Cutting {
    serve() {
        return `Serving cutting Chai`;
    }
}
function serve(chai) {
    if (chai instanceof kulhadChai) {
        return chai.serve();
    }
}
function isChaiOrder(obj) {
    return (typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number");
}
function serveOrder(item) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar}
        sugar`;
    }
    return `Serving custom chai: ${item}`;
}
function MakeChai(order) {
    switch (order.type) {
        case "masala":
            return "masala chai";
            break;
        case "ginger":
            return "Ginger Chai";
            break;
        case "elachi":
            return "elachi chai";
            break;
    }
}
function brew(order) {
    if ("spicelevel" in order) {
        //
    }
}
function isStringArray(arr) {
    return Array.isArray(arr) && arr.every(item => typeof item === "string");
}
//# sourceMappingURL=TypeNarrowing.js.map