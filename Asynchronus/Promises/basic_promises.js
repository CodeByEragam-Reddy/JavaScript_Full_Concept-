//asynchronus JAVASCRIPT
// 1.SYNCHRONUS JS :-  step by step execution
// 2.asynchronus js :- unorder


function task1(a){
    setTimeout(()=>{
        console.log("task1")
    },4000)
    
}

function task2(b){
    setTimeout(()=>{
        task1()
        console.log("task2")
    },2000)
    
}


function task3(c){
    setTimeout(()=>{
        task2()
        console.log("task3")
    },3000)
    
}


function task4(d){
    setTimeout(()=>{
        task3()
        console.log("task4")
    },1000)
    
}

task1(()=>{
    task2(()=>{
        task3()
    })
})

// task1()
// task2()
// task3()
// task4()