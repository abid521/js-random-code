// let h1 = document.querySelector("h1");

// function changeColor(color, delay) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let num = Math.floor(Math.random() * 5) + 1;
//       if (num > 3) {
//         reject("promise rejected");
//       }
//       h1.style.color = color;
//       console.log(`color changed to ${color}`);
//       resolve("color changed");
//     }, delay);
//   });
// }

// async function show() {
//   try {
//     await changeColor("red", 1000);
//     await changeColor("green", 1000);
//     await changeColor("blue", 1000);
//   } catch (error) {
//     console.log("Error Caught");
//     console.log(error);
//   }

//   let a = 5;
//   console.log(a);
//   console.log("new number = ", a + 3);
// }
// show();
// changeColor("red", 1000)
//   .then(() => {
//     console.log("red color was completed");
//     return changeColor("green", 1000);
//   })
//   .then(() => {
//     console.log("green color was completed");
//     return changeColor("blue", 1000);
//   })
//   .then(() => {
//     console.log("blue color was completed");
//   });

// let greet = async () => {
//   // throw "Weak Connection";
//   return "hello World";
// };

// greet()
//   .then((result) => {
//     console.log("promise was fulfilled");
//     console.log("the result is : ", result);
//   })
//   .catch((error) => {
//     console.log("promise was rejected with error : ", error);
//   });

// function getNum() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let num = Math.floor(Math.random() * 10) + 1;
//       console.log(num);
//       resolve();
//     }, 1000);
//   });
// }

// async function demo() {
//   await getNum();
//   await getNum();
//   await getNum();
// }
// demo();


