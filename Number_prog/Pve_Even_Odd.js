//check it is positive if it is +ve find even  or odd
let num = Number(prompt("enter a number"))
if(num>0){
    if(num%2==0){
        console.log("it is even number")
    }
    else{
        console.log("it is odd number")
    }
}
else{
    console.log("it is not positive number")
}