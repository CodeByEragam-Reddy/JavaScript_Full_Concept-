//string methods
//toUpperCase() // toLowerCse() // startWith() // endsWith() //inclueds() // indexOf()
//indexOfLost() //charAt() //charCodeAt() //include() // concat
//slipt // slice // join // subString() // trim() // 

let para = "My name is Nakkala Eragam Reddy i am from kadapa"
console.log(para.toUpperCase());
console.log(para.toLowerCase());
console.log("----------------------------------")

console.log("startsWith() method")
console.log(para.startsWith("My")) //true =>the result in boolean 
console.log(para.startsWith("My",0))//1st para value and 2nd para "index" value
console.log(para.startsWith("name",1))//false =>it check that index position vale stated or not
console.log(para.startsWith("my")) //false ==>based asci value it throw the boolean values
console.log("-------------------------------------------")

console.log("endsWith")
console.log(para.endsWith("a")) // true
console.log(para.endsWith("rapa")) // false
console.log(para.length)//48
console.log(para.endsWith("pa", 48))//true
console.log(para.endsWith("Reddy",31)) // true it check last value 31 length or not

console.log("----------------------------------------------")
//creating string finding index positions
let str ="Welcome"
console.log(str.includes("e")) //true
console.log(str.includes("a")) //false
console.log("--------------------------------")
console.log(str.indexOf("l")) //2
console.log(str.indexOf("lco")) //2
console.log(str.indexOf("z")) //-1 //char is not present it will give -1 index
console.log(str.indexOf("ze")) //-1

console.log("---------------------------------------")

console.log(str.indexOf('e'))  //1 it check stating position 
console.log(str.lastIndexOf("e")) //6 it check last position of vales and give index position

console.log("----------------------------------------")
// create a string find index value "charAt"
console.log(str.charAt(3))//c it give values 
console.log(str.at(3)) //c  it also give vales
console.log(str.charCodeAt(3)) // 99
console.log(str.charCodeAt(9)) //NaN   //Out of the index 
console.log(str.trim())
console.log("-----------------------------------------------")










