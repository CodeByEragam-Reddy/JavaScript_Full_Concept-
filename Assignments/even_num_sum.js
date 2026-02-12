//Create  a heterfogenous array print even value without_built_in methods
//and sum the even number using built in method

let arr = [12,45,"hi",6,88,75]
let res=[]

for(let i=0; i<arr.length; i++){
    if(typeof arr[i]=== 'number'){
        if(arr[i]%2==0){
            res[res.length]=arr[i]   
        }
    }
}
console.log(res)

let sum = res.reduce((pre, curr)=>{
    return pre+curr
})
console.log(sum)