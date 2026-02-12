//find the max ele of an arr

let arr =[1,5,7,8,62,5,8]
let max = arr[0]
for(let elem of arr){
    if(elem >max){
        max = elem
    }
}
console.log(max)

