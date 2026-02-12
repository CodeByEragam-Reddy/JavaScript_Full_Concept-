// i)Create a homogenoues array & print odd numbers without built_in methods
// ii)and add the all odd number using array in_built method

let arr = [12,21,7,61,43,512,22,47]
let res =[]
for(let i=0; i<arr.length; i++){
    if(arr[i]%2 == 1){
        res[res.length] = arr[i]
    }
}
console.log(res)
let sum = res.reduce((pre,curr)=>{
    return pre+curr
})
console.log(sum)
