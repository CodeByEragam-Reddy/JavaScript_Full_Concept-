//take user array and sum the even numbers

let input =prompt("enter the values")//123456
console.log(input) //123456
let arr=[];
let sum=0;
for(let i=0; i<input.length; i++){
    console.log(input[i]) //line by line o/p
    //to  store values in an array 
    arr[arr.length] = Number(input[i])
    //sum the all values
    // sum = sum+input[i] //concatninng
    // it will do concatining because array in the form of string
    //to over come it by using Number() method
    sum = sum+Number(input[i]) //sum  the values
}
console.log(arr) //
console.log("sum of array ele is:"+sum)