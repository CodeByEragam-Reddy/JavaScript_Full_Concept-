console.log('split(): it will convert string to array')
let names = "Eragam Reddy"
console.log(names[0]) //E
console.log(names[5]) //m
console.log(names[7,8,9])//d


console.log(names.split("")) // split on where space( ) is there //['Eragam', 'reddy']
let arr = names.split("")
console.log(arr[0]) //Eragam
let rev = arr.reverse()
console.log(rev)
let res = rev.join("")
console.log(res)
