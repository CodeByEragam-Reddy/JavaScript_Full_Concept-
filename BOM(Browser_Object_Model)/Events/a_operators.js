// adding two values
let num = ()=>{
        
    let num1 = Number(prompt("enter num1 value"));
    let num2 = Number(prompt("enter num2 value"));

    let sum = num1+ num2
    console.log(sum)
}


 // mul two values
let mul =()=>{
   let x = Number(prompt("enter x value"));
   let y = Number(prompt("enter y value"));
   
   let mul = x * y

   console.log(mul)
}

// check given number  even or odd
let evenOdd = ()=>{
    let num =Number(prompt("enter a value"))

   alert(num%2==0 ? (`${num} is even`) : (`${num} is odd`))

    // if(num % 2 == 0)
    //     console.log("it is even  number")
    // else
    //     console.log("it is odd number")
}

// sub of two values

//sum of only even num

// sum of only odd numbers


// increate a butttun value
let count = 0;
function increment(){
    count += 1
    console.log(count) 
}

