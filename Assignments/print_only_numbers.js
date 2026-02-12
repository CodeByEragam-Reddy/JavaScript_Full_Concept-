let arr = [1,34,"hi", 4,"hello",132,45,"bye"]
    // print only numbers in  heterogeneous array without built methods
    let res =[]
    for(let i=0; i<arr.length; i++){
        if(typeof arr[i] === 'number'){
            res[res.length]= arr[i]
        }
        
    }
    console.log(res)
