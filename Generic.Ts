function wrapInArray<T>(item: T): T[]{
    return[item]
}
//T(data type h)datatype return array of integer 
//(method){body}A,B to pehle
//  A data chlega  then B data chlega

wrapInArray("masala")
wrapInArray(42)
wrapInArray({flavour: "Ginger"})

function pair<A, B>(a: A, b: B):[A, B] {
    return[a, b]
}

pair("masala", 20)
pair("masala", {flavour: "Ginger"})

interface Box<T> {
    content: T
}

const numberBox: Box<number> = {content: 10}
const stringBox: Box<string> = {content: "aakansha"}
const booleanBox: Box<boolean> = {content: true}
const floatBox: Box<number> = {content: 1.25}


interface ApiPromise<T>{
    status: number,
    data: T
}

const res: ApiPromise<{flavor: string}> = {
    status: 200,
    data: {flavor: "masala"}
}