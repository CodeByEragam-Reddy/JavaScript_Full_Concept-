//filter method without built in methods


let arr =[12,13,14,15,20,3,40,53,110]
let res = []
for(let i=0; i<arr.length; i++){
    if(arr[i]%2 == 0){
        res.push(num[i])
        // res[res.length] = arr[i]
        //res.length => it gives length of the array emty array length is "zero"
    }
}
console.log(res)

function withMethds(){
    let arr1 =[12,23,1,4,5,43,56,78,9]

    let res1 =arr1.filter((elem)=>{
        return elem%2==0
    })
    console.log(res1)

}

