//write factorial program

let num= Number(prompt("enter a number"))
let res = 1;
for(let i=1; i<=num ; i++){
    // 1*2*3*4*5
    res = res*i
}
console.log(res)