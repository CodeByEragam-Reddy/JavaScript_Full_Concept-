//second max ele of an array 


let arr  =[1,-20,3,9]
let max1 = arr[0]
let max2 = arr[1]
for(let elem of arr){
    if(elem > max1){
        max2 = max1
        max1 = elem
    }
    else if(elem > max2 && elem != max1){
        max2 = elem
    }
}
console.log(max2)
