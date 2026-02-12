//second min if the array

let arr  =[1,-20,3,9]
let min1 = arr[0]
let min2 = arr[1]
for(let elem of arr){
    if(elem < min1){
        min2 = min1
        min1 = elem
    }
    else if(elem < min2 && elem != min1){
        min2 = elem
    }
}
console.log(min2)
