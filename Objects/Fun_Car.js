//creating car with funtion

let car = {
    brand :"Tata",
    carname: "punch",
    color :"blue",
    break : function(){
        console.log("break applied")
    }
}
console.log(car)

//accessing the properties 
console.log(car.brand)//Tata
console.log(car['carname'])//punch
car.break() //break applied

// CURD operation
console.log("Update car color")
car.color = "black" //car color updated to black
console.log(car.color) // break

console.log("modifications of car")
car.speed=230
console.log(car) //{brand: 'Tata', carname: 'punch', color: 'black', speed: 230, break: ƒ}
console.log(car.speed) //230

console.log("deting the properties")
delete car.brand
console.log(car)//{carname: 'punch', color: 'black', speed: 230, break: ƒ}