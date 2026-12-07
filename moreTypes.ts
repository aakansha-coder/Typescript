let response: any = "42";

let numericLength:number = (response as string).length;

type Book = {
    name: string;
};

let bookString = '{"name":"who moved my cheese"}';
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject);

const inputElement = document.getElementById("username") as HTMLInputElement;

let value:any

value = "chai"
value = [1, 2, 3]
value = 2.5
value.toUpperCase()

let newValue:unknown

newValue = "chai"
newValue = [1, 2, 3]
newValue = 2.5
if(typeof newValue === "string"){
   newValue.toUpperCase();
}

try {

} catch (error:any) {
    console.log(error.message);
}

const data:unknown = "chai aur code"
const strData: string = data as string

type role = "admin" | "user" | "superadmin"

function redirectBasedOnrole(Role:role): void {
    if(Role === "admin"){
        console.log("Redirecting to admin dashboard");
        return
    }
    if(Role === "user"){
        console.log("Redirecting to admin dashboard");
        return
    }
    Role;
}

function neverReturn():never{
    while(true){}
}