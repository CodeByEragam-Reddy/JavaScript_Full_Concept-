console.log("Looping through the arrays using defferent types of loop")

//for loop
console.log("for loop")
let arr = [1,2,4,5,63,4]


for(let i=0; i<arr.length; i++){
    console.log(arr[i])
}

//forEach()
console.log("forEac()")
arr.forEach((ele)=>{
    console.log(ele)
})


//for of
console.log("for of")
for(let elem of arr){
    console.log(elem)
}


//for in
console.log("for in")
for(let ele in arr){
    console.log(arr[ele])
}



//for