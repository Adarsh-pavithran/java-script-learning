// Array Destucturing

// Without destructuring

// const number =[10,20,30];
// let first = number[0]
// let second = number[1]
// let third = number[2]
// console.log(first)
// console.log(second)
// console.log(third)

// with Destructuring

// const number =[10,20,30];
// const [first , second , third ]= number;
// console.log(first);
// console.log(second);
// console.log(third);

// skip,default,


// Object Destructuring

// const person ={name:"Alise",age:25};
// const{name,age}=person;
// console.log(name,age);

// Nested Destucturing

// const employee={
//     name:"abc",
//     address:{
//         city:"delhi",
//         pin:670672
//     }
// };

// const{ name,address:{city,pin}}=employee;
// console.log(name);
// console.log(city);
// console.log(pin);


// Destructuring in function parameter

// const person={
//     name="adarsh",
//     age=21,
//     city="kannur",};

// function display(p){
//     console.log(p);
// console.log(p.name);
// console.log(p.age);
// console.log(p.city);
// };

// with Destructuring in function parameter


const person={
    name:"adarsh",
    age:21,
    city:"kannur"};

function display({name , age ,city}){
    console.log(name);
}
display(person)

