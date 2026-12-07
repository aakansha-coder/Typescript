// class Chai {
//     flavour: string;
//     price: number

//     // constructor(flavour: string, price: number) {
//     //     this.flavour = flavour
//     //     this.price = price

    
//     constructor(flavour: string, price: number) {
//         this.flavour = flavour
//         this.price = price
//         console.log(this);
//     }
// }

// const masalaChai = new Chai("Ginger", 20)
// masalaChai.flavour = "masala"

//*access modifier*//

// class Student {
//     name: string;
//     roll_no: number

//     constructor(name: string, roll_no:number) {
//         this.name = name
//         this.roll_no = roll_no
//         console.log(this);
//     }
// }

// const roomStudent = new Student("mahira", 21)
// roomStudent.name = "taniya"
// roomStudent.roll_no = 11


// class Bar {
//     entry: string;
//     price: number
    

//     constructor(entry: string, price: number) {
//         this.entry = entry
//         this.price = price
//         console.log(this)
//     }
// }

// const beerBar = new Bar("bar welcome", 25000) 
// beerBar.entry = "bar show"
// beerBar.price = 5000

class lounge {
    public area: string = "stay with good service"
    private Area = "stay with VVIP treatment"

    reveal(){
        return this.Area //ok
    }
}

const l = new lounge()
l.area = "hp"
l.reveal()


class shop {
    protected shopName = "associate corner"
}

class Branch extends shop {
    getName(){
        return this.shopName
    }
}

new Branch().getName

class Wallet{
    #balance = 100
    
    getBalance(){
        return this.#balance
    }
}

const computer = new Wallet()

class Temp{
    readonly capacity: number = 250

    constructor(capacity:number){
        this.capacity = capacity
    }
}

//control gate

class modernChai {
    private _sugar = 5

    get sugar(){
        return this._sugar
    }

    set sugar(value: number) {
        if (value > 5) throw new Error("too sweet");
        this.sugar = 3
    }
}

const c = new modernChai()
c.sugar = 3

class ekChai {
    static shopName = "Chai or code"

    constructor(public flavour: string){}
}
console.log(ekChai.shopName);

abstract class Drink{
    abstract make(): void
}


class myChai extends Drink{
    make(): void {
        console.log("Brewing chai")
    }
}

class Heater {
    heat(){}
}

class Chaimaker{
    constructor(private heater: Heater){}

    make(){
        this.heater.heat
    }

}
