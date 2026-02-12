//combination of addition and subtraction
//first do operation after concatination
console.log(31+"31"-2)//3129
console.log("31"+"2"-"1") //3130
console.log("31"+"31"*2) //3131
console.log(31+"31"*2) //93


console.log(Boolean(null)) //false
console.log(!null) // true
console.log(Boolean(undefined))//false
console.log(!undefined) // true

console.log(Boolean("")) //false
console.log(Boolean("jnnk"))//true
console.log(!"") //true
console.log(!"kjn ") // false
console.log(!'1'+'1' )// false1
console.log(!''+ !!'') //1

//


console.log(typeof('number'))
console.log(Number("smith")) //NaN
console.log(typeof('Ali'))  //string
console.log(typeof("12"))   //string
console.log(Number("12"))    //12
console.log()


console.log(!undefined === !!null) // true===!true // 1===false // 1===0  =>//false
console.log(null-'null') // 0 -null // NaN
console.log('NaN'+'NaN'-!NaN) //NaNNaN-true // NaNNaN-1 =>//NaN
console.log(!undefined==!null)//true == true //1==1 / => true
console.log(!null ===!0) //true === 1 // 1===1 //=> true
console.log(!!!true+'null'-0)//false+null-0 =>//NaN


let x = Number("10")
console.log( typeof(x))

//pre increment
let q =10;
console.log(++q)//11

//post increment
let z=10;
console.log(z++) //10

//pre decrement
let a = 10
console.log(--a)//9

//post decrement
let b = 10
console.log(b--)//10




function processData(input) {
    //Enter your code here
    console.log("Hello World!")
} 
processData(12)

