function sum(){
    let x = Number(prompt("Enter a number"))
    let y = Number(prompt("Enter a number"))
    let z = x+y;
    console.log(z)
}


//check even or odd
function evenOrOdd(){
    let num = Number(prompt("enter a number"));
    // if(num%2==0){
    //     console.log("it is even")
    // }
    // else{
    //     console.log("it is even")
    // }
    console.log(num%2==0 ? "it is even":"it is odd")
}

//to find factorial of a number

function factorial(){
    let num = Number(prompt("Enter a number"))

    // let num =5;
    let fact =1;
    for(let i=1; i<=num; i++){
        fact = fact*i
    }
    // return fact
    console.log(fact)
}


//create arrow function finding biggest of two numbers
let sec_max =(a,b)=>{
    console.log(a>b ? b : a);
}


//palimdrom

function palindrom(){
    let num = Number(prompt("Enter a number"))
    // let num = 121
    let rev = 0,copy=num;
    while(num!=0){
        let res = num%10;
        rev = rev*10+res
        num = parseInt(num/10)
    }
    console.log(rev == copy ? "it is palindrom" : "not a palindrom")
}


//factor of a number or not

let factors = ()=>{
    let num = Number(prompt("Enter a number"))
    let count =0;
    let arr =[]
    for(let i=1; i<num; i++){
        if(num%i==0){
            arr.push(i)
            // console.log(i)
            count++;
        }
    }
    console.log("count is: " +count)
    console.log(arr)

}

//print the sum of an array
let arr = [1,2,3,4,5]
let sumArr = (nums)=>{
    
    let sum=0
    // for(let i=0; i<arr.length; i++)
    //     sum = sum+arr[i]
    for(let ele of nums){
        sum = sum+ele 
    }
    console.log(sum)     
}

//