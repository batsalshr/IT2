/*
//Synchronous Example
console.log("1");
console.log("2");
console.log("3");
*/

/*
//Asynchronous Example
console.log("1");
setTimeout(()=> console.log("2",2000));
console.log("3");
*/

//Callback Functions
//hows how one function can be passed into another and executed later — the foundation of asynchronous JS (before Promises).
//A callback is a function passed as an argument to another function.
//It’s executed later — often after a certain task completes.

/*function calculateBonus(amount, customCalculatorFn){
    return customCalculatorFn ? customCalculatorFn(amount) : 0.15 * amount;
}

console.log(calculateBonus(10));
console.log(calculateBonus(100, function customFn(amount) {
    return 0.3 * amount;
}));
*/

let myPromise = new Promise((resolve, reject) => {
  let success = true; // simulate condition

  if (success) {
    resolve("Task completed successfully!");
  } else {
    reject("Something went wrong!");
  }
});

