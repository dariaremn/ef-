// const makePromise = (text, delay) => {
//     return new Promise(resolve => {
//       setTimeout(() => resolve(text), delay);
//     });
//    };
   
//    const promiseA = makePromise("promiseA value", 1000);
//    const promiseB = makePromise("promiseB value", 3000);
   
//    Promise.all([promiseA, promiseB])
//     .then(value => console.log(value)) //["promiseA value", "promiseB value"]
//     .catch(error => console.log(error));


    // const makePromise = (text, delay) => {
    //     return new Promise(resolve => {
    //       setTimeout(() => resolve(text), delay);
    //     });
    //    };
       
    //    const promiseA = makePromise("promiseA value", 1000);
    //    const promiseB = makePromise("promiseB value", 3000);
       
    //    Promise.race([promiseA, promiseB])
    //     .then(value => console.log(value)) // "promiseA value"
    //     .catch(error => console.log(error));
    
        Promise.any([
            new Promise((resolve, reject) => setTimeout(() => reject(new Error("Упс!")), 1000)),
            new Promise((resolve, reject) => setTimeout(() => resolve(1), 2000)),
            new Promise((resolve, reject) => setTimeout(() => resolve(3), 3000))
          ]).then(alert); // 1
          



        //   DODATKOVI ZAVDANYA
// 1

// const promise1 = Promise.resolve('Результат 1');

// const promise2 = 42; // будь-яке значення, автоматично буде обгорнуте в Promise

// const promise3 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve('Затримка виконана (результат 3)');
//   }, 1000);
// });

// Promise.all([promise1, promise2, promise3])
//   .then((results) => {
//     console.log('Усі проміси виконані:', results);
//   })
//   .catch((error) => {
//     console.error('Один із промісів відхилено:', error);
//   });

// // 2
const makePromise = (text, delay) => {
    return new Promise(resolve => {
      setTimeout(() => resolve(text), delay);
    });
   };
   
   const promiseA = makePromise("promiseA value", 1000);
   const promiseB = makePromise("promiseB value", 3000);
   
   Promise.race([promiseA, promiseB])
    .then(value => console.log(value)) 
    .catch(error => console.log(error));

    // 3
    new Promise((resolve, reject) => reject("error")).catch(error =>
        console.error(error)
       );
       
       Promise.reject("error").catch(error => console.error(error));
       
    //    4
    new Promise(resolve => resolve("success value")).then(value =>
        console.log(value)
       );
       
       Promise.resolve("success value").then(value => console.log(value));