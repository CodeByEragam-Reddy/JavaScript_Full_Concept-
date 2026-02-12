// simple example of timing funtions 
//single  timing funtion 
let example1 = ()=>{
    console.log("hello")
}


// multiple setTimeout Funtion
let example2 =()=>{
    setTimeout(() => {
        console.log("welcome to")
    }, 1000);

    setTimeout(()=>{
        console.log("FSDI")
    },2000)

    setTimeout(()=>{
        console.log("cource")
    },3000)
}
