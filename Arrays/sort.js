// find second maxElement with builtin methods
let num  =[5,2,4,6,1,3 ]
let num1 =[1,5,6,45,100,15,"ai",24,"Bill",233]
num.sort()
num1.sort()

//sort() method is a by default accendding order baased on asci value
//to avoid asci values accept funtions as a  argument
console.log(num)//[1,2,3,4,5,6]
console.log(num1) //[1, 100, 15, 233, 24, 45, 5, 6, 'Bill', 'ai']



let arr = [12,4,23,54,76,65,6,3,11]
let res = arr.sort((a,b)=>{
    return b-a
})
console.log(res)
console.log(`second max ele is: ${res[1]}`)
console.log("second max ele is:" +res[1])

console.log("------------------------------------")
//print second max ele in even number only
let arr3 = [11,55,44,66,99,22,15,33]
function secondMaxEle(myObject){

    let res = arr3.sort((a,b)=>b-a)
    return res[1]
}
console.log(secondMaxEle(arr3))


let s = new Date(19-11-2024);
console.log(s)
