

let btns = document.getElementsByClassName("btn");
console.log(btns);
let screen = document.getElementById("screen")
console.log(screen)
screen.disabled = true // disable the input so that user cannot directly type anything
let equals_btn = document.getElementById('equals')
let calcel_btn = document.getElementById('cancel');
let remove_btn = document.getElementById('remove');


for(let button of btns){
    button.onclick =()=>{
        // console.log(elem.innerText)
        screen.value += button.innerText

    }
}

//calculating the screen value
equals_btn.onclick = ()=>{
    let output = eval(screen.value)
    screen.value = output
}

//cancel the screen value
calcel_btn.onclick =()=>{
    screen.value = ""
}

//remove the each char or num
//remove the screen value one by one
remove_btn.onclick =()=>{
    let output = screen.value
    screen.value = output.slice(0, output.length-1);
}

