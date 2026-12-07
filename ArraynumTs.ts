const bankPrivate: string[] = ["HDFC", "ICICI"]
const bankCharge: number[] = [10000, 25000]

const rating: Array<number> = [1.2, 2.5]

type bank = {
    name: string;
    charge: number
}

const acc: bank[] = [
    {name: "HDFC", charge: 15000},
    {name: "ICICI", charge: 25000},

]

const cities: readonly string[] = ["jhanjhar", "jaunpur"]
//cities.push("pune")


const table: number[][] = [
    [1, 2, 3],
    [4, 5, 6]
    
]

//tuple

let bankTuple: [string, number];
bankTuple = ["hdfc", 45]

let userInfo: [string, number, boolean?]
userInfo = ["ramesh", 101, false],
userInfo = ["suresh", 102, true]
userInfo.push("mohit", 101, true)

const location: readonly [number, number] = [28.66, 32.22]

const bankType: [name: string, check: boolean] = ["saving acc", true]

//enum apni choice rakhta h decide by user 

enum openingAcc {
    SAVINGACCOUNT,
    CREDITACCOUNT
}

const Acc = openingAcc.SAVINGACCOUNT

enum courseType {
    COMPUTERSCIENCE = 101,
    DBMS = 102,
    OS //103

}

const Type = courseType.OS

enum ChaiType {
    MASALA = "masa0la",
    GINGER = "ginger"
}

function makeChai(type: ChaiType){
    console.log(`Making: ${type}`);
}

makeChai(ChaiType.MASALA)

let t: [string, number] = ["chai", 10]
t.push("extra")