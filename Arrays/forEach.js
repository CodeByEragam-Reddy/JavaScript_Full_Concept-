//forEach methos accept only funtion as argument
//forEach is not executed for empty ele 
// it not allow string or values


let num = [1,2,5,6,8,45,85]

// for(let i=0; i<num.length; i++){
//     console.log(num[i])
// }

// by using for loop use forEach()
num.forEach(function(i){
    console.log(i)
})

console.log("-------------------------------")
//sum of even numbers

let num1 =[4,12,14,13,65,75,25]
num1.forEach((x,i,arr)=>{
    // first para is take values
    //second para is give index position of on array 
    //para3 give old array as it is

    // if(i%2==0){
    //     console.log(i)
    // }
    // console.log(arr)
    console.log(i +"="+x*2)
    
})
// console.log(x)

console.log("----------------------")
let sum =0;
let numbers =[1,45,23,96,12,36,22]
numbers.forEach(myFunction);

function myFunction(item){
    sum += item;
}
console.log(sum)