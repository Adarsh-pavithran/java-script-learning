// let pattern=/cat/i;
// let result=pattern.test('that my cat')
// console.log(result)

// let pattern=/h..t/
//  console.log(pattern.test('hot'))
//  console.log(pattern.test('heat'))

 // a- custom set[]

//  let pattern =/[cr]at/;
//  let result=pattern.test('rat or cat')
//  console.log(result)


//  b-predefined Classes


// let pattern=/\d/
// console.log(pattern.test(123))


// \d - digit,
// \D - anything except digits,
// \w(word characters) - letters + numbers + underscore(a - z, A - Z, 0 - 9, _),
// \W = special characters(@, #, $ etc.),
// \s(white space) = space, tab, newline
// \S(non - white space) = anything except space


// let pattern=/ab+/
// console.log(pattern.test('ab'))
// console.log(pattern.test('aaabbb'))
// console.log(pattern.test('bbbaaa'))
// console.log(pattern.test('ababab'))

// ^

// let pattern=/^Hello/
// let res=pattern.test('Hello guys')
// let result=pattern.test('Hi guys')
// console.log(res)
// console.log(result)


// $


// let pattern=/world$/
// let result=pattern.test('Hello world')
// let res=pattern.test('Hi guys')
// console.log(res)
// console.log(result)


// let pattern=/(ab)+/;
// console.log(pattern.test('abaa'));
// console.log(pattern.test('bbaa'));

// let pattern=/dog|cat/;
// console.log(pattern.test('i have dog'))

// let pattern=/\./;
// console.log(pattern.test('gmail.com'));

const str = "adarsh"
const result = str.split('').reverse().join('')
console.log(result)

let resversestr = ''
for(let i = str.length-1; i>=0; i--){
    resversestr +=str[i]
}
console.log(resversestr)

function palindrome(str){
    const result = str.split('').reverse().join('')
    return  str  === result 

}
console.log(palindrome(str))



// Logical questions


let arr =[1,2,3,5]








