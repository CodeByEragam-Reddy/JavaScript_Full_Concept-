//reduce(pre,curr) 

let arr =[12,5,3,6,9,15]

let res = arr.reduce((pre,curr)=>{
    console.log(`pre_val= ${pre}+ curr_val= ${curr} => ${pre+curr}`)
    return pre+curr
})
console.log(res)


//without methods

