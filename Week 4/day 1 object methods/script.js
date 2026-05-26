   
   
//    object.keys

   const person={
    name:'adarsh',
    age:21,
    place:"kannur",
}
// console.log(Object.keys(person));

// console.log(Object.values(person));


// Object.entries(obj-name)

// console.log(Object.entries(person))

// freeze

// Object.freeze(obj-name)-Makes object immutable  (no change allowed)

// Object.freeze(person)
// person.age=18;
// console.log(person.age)


// Seal

// project.seal(obj-name)-prevent adding/removeing properties but allows modification

// Object.seal(person)
// person.age=24
// person.education='ug'
// console.log(person)

// object.fromEntries

// const num=[['x',10],['y',20]]
// const obj=Object.fromEntries(num)
// console.log(obj)
 
// Object.hasOwn

console.log(Object.hasOwn(person ,'age'))
console.log(Object.hasOwn(person,'education'))

