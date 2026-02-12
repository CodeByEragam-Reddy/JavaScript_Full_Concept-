//it is used to common operation on the array elements and it returns new array of modified ele. 
//it is one of the HOR funtion bcg it accept a fun as a arg
//it not modify orginal array
let arr = [2,1,26,46,89,6,16,65,4,66]
console.log(arr)
let res =[]
// without map() method with logic
for(let i=0; i<arr.length;i++){
    res[i] = arr[i]+2
    // res.push(add)  
}
console.log(res)


//with map() method
let arr1 = [2,1,26,46,89,6,16,65,4,66]
console.log(arr1)
//map can take rach ele and perform some operation and store to the  new array 
let res1= arr1.map((ele)=>{
     return ele+2
    
})
console.log(res1)



