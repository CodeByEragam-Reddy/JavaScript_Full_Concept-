//Create a homogeneous Array sort a accending and desending 
//find secound max and min and  sum the two values

let arr =[12,25,313,51,87,452,313]
let acce = arr.sort((a,b)=>{
    return a-b
})
console.log(acce);
console.log(acce.reverse())
console.log(acce[1])
console.log(acce[acce.length-2])
console.log("min and max sum is:"+ acce[1]+acce[acce.length-2])

