

// Promise 
// A promise is used to handle asychronous operations 
// (like Api call , timers , data fetching )

// In JavaScript, a Promise is an object representing the eventual 
// completion (or failure) of an asynchronous operation and its resulting value.
//  It serves as a placeholder for a result that is not yet known but will be available in the future

// 3 states

// 1) pending => Wating
// 2) resolve(fullfilled) => Sucess handled by .then()
// 3) reject => Failed handled by catch()

// Creating a Promice

// let mypromice = new promice((resolve ,reject)=>{
//     let Sucess = true
//     if(Sucess){
//         resolve('Task completed')
//     }else{
//         reject('Task failed')
//     }

//     })

//     mypromice
//     .then((result)=> console.log(result))
//     .catch((err)=> console.log(err))

// promising changing

//  let mypromise = new Promise((resolve , reject)=>{
//     resolve(5)
// })
// mypromise
// .then((num)=>{
//     console.log(num)//5
//     return num * 2

// })

// .then((num)=>{
//     console.log(num)//10
//     return num + 3

// })
// .then((num)=> console.log(num)//13
// )
// .catch((err)=> console.log(err.message))

// Promise.all()


// const p1 = Promise.resolve(10);
// const p2 = Promise.resolve(20);
// const p3 = Promise.resolve(30);

// Promise.all([p1,p2,p3])
// .then((result)=>{
//     console.log('promise result : ', result);

// })
// .catch((error)=>{
//     console.log('Error : ', error);

// })

// Promise.race()

// let fast = new Promise(resolve=> setTimeout(()=>resolve("Fast"),
// 1000));

// let slow = new Promise(resolve=> setTimeout(()=>resolve("Slow"),
// 500));

// Promise.race([fast,slow])
// .then(result=> console.log(result));


//  const p1 = Promise.resolve(10);
//  const p2 = Promise.resolve(20);
//  const p3 = Promise.resolve(30);

//  Promise.any([p1,p2,p3])
//  .then(result=> console.log(result))
//  .catch(error=> console.log(error));






















