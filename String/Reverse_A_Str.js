function reverseString(){
    let str = "I like JavaString"
    let arr =str.split(" ")
    console.log(arr)
    let rev = arr.reverse() 
    console.log(rev)
    
}
// reverseString()


// toString() is used to convert array to string
let arr =132352
let sub = (arr)=>{
    console.log(arr.toString());
}
sub(arr)