//object destructuriing to avoid the conflict of accessing value by using destructuring


let car1 = {
    brand :"Tata",
    carname: "punch",
    color :"blue",
    breakk : function(){
        return("break applied")
    }
}
console.log(car1)

//object destructing properties should be same but in array we can also take deferent
let{carname,brand,color,breakk} = car1
console.log(brand) //Tata
console.log(color) //blue
console.log(breakk());
