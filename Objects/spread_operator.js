

let car1 = {
    brand :"Tata",
    carname: "punch",
    color :"blue",
    break : function(){
        console.log("break applied")
    }
}
console.log(car1)


let car2 = {
    ...car1, //by using spread operator we can access car1 object
    mileage :"23km/lr"
}
console.log(car2)//{brand: 'Tata', carname: 'punch', color: 'blue', mileage: '23km/lr', break: ƒ}