//creation of object
//object is block of code  used to store the both properties and behaviours (of realworld entity) in the form of key and value
//js object is created by using "{}"" currly brackets , it stores only unique key
//js object are "mutable in nature",we can modify the objects by adding or removing or uodating keys
//Any funtionality of object if u want to define we use funtion

let person = {
    fName :"Eragam",
    lName :"reddy",
    Stream : "CSE",
    YOP : 2024,
    StatingDate : 2020,
    EndingDate : 2024
}
// we can access object by using (.) || [" "] operators
console.log(person) //{fName: 'Eragam', lName: 'reddy', Stream: 'CSE', YOP: 2024, StatingDate: 2020, …}
//while accessing values of a object by using (.) || [""]
console.log(person.fName, person.lName, person.YOP)//Eragam Reddy 2024
console.log(person.fName .lName)//undefined
// console.log(person.fName , lName)//lName is not defined
console.log(person["fName"])// Eragam
console.log(person["fName" ,"lName","YOP"]) //2024
console.log(person['fName'],person["lName"],person["YOP"]) //Eragam Reddy 2024
