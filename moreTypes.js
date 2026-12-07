"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
let numericLength = response.length;
let bookString = '{"name":"who moved my cheese"}';
let bookObject = JSON.parse(bookString);
console.log(bookObject);
const inputElement = document.getElementById("username");
let value;
value = "chai";
value = [1, 2, 3];
value = 2.5;
value.toUpperCase();
let newValue;
newValue = "chai";
newValue = [1, 2, 3];
newValue = 2.5;
if (typeof newValue === "string") {
    newValue.toUpperCase();
}
try {
}
catch (error) {
    console.log(error.message);
}
const data = "chai aur code";
const strData = data;
function redirectBasedOnrole(Role) {
    if (Role === "admin") {
        console.log("Redirecting to admin dashboard");
        return;
    }
    if (Role === "user") {
        console.log("Redirecting to admin dashboard");
        return;
    }
    Role;
}
function neverReturn() {
    while (true) { }
}
//# sourceMappingURL=moreTypes.js.map