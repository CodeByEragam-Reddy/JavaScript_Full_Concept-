//
//if u use Number() output takes single value
//Number() with string it give NaN eg:-1,2,3,4,5 =>NaN
let num = prompt("enter a array values");
let arr =[]
let sum = 0;
let mul =1;
for(let i=0; i<num.length; i++){
    if(num[i]%2==0){
        arr[arr.length] = Number(num[i])
        sum = sum + Number(num[i])
        mul = mul * Number(num[i])
    }    
}
console.log(arr);
console.log(sum);
console.log(mul)

