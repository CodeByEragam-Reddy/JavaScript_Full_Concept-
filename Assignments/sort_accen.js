//sorting array in accending order without using sort method

let arr = [1,52,92,72,6,3,5,4,25]
for(let i=0; i<arr.length; i++){
    for(let j=i+1; j<arr.length; j++){
        // console.log(`i=${arr[i]}`,`j=${arr[j]}`)
        let temp;
        if(arr[i] > arr[j]){
            temp = arr[i]
            arr[i] = arr[j]
            arr[j] = temp
        }
    }
    // console.log(arr)
}
console.log(arr)