// function sayHello() {
 //     let you = prompt("What's your name? ");
 //     console.log("Hello", you + "!")
 // }

 // sayHello()

 // Create an array of descriptive words.
// let descriptiveWords= ["Who goes", "what must be must be", "ebuka","umeh"]
 // Create a function that contains a prompt asking the user for a name
// function UserName(){
//     let promptName = prompt("User Name Pls");
     // Select a random value from the array using Math.random
//     let randomIndex = Math.floor(Math.random() * descriptiveWords.length);
//     let randomWords = descriptiveWords[randomIndex]
     // Output into the console the prompt value and the randomly selected array value.
//     console.log(`${promptName} ${randomWords}`)
// }

 // Invoke the function
 // UserName()
 // Set up two variables containing number values
 // let Num = 10;
 // let Num2 = 5;
 // Set up a variable to hold an operator, either + or -.
 // let operator =  "+" || "-";
 // function calculator(addNum, subractNum, operator) {
 //     if ( operator == "+"){
 //         addNum = Num + Num2
 //     }else if ( operator == "-") {
 //         subractNum = Num - Num2
 //     }else {
 //         addNum =Num + Num2
 //     }
 //     console.log(add)
 // }

// function arraySlice(arr,beginIndex, endIndex) {
//     beginIndex = beginIndex === undefined ? 0 : beginIndex;
//     endIndex = endIndex === undefined ? arr.length : beginIndex;
//     if (!beginIndex && !endIndex) {
//         return arr;
//     }
//     let newArray = [];
//     if(beginIndex && endIndex) {
//         for(let i = beginIndex; i < arr.length; i++) {
//             newArray.push(arr[i]);
//             if(i === endIndex - 1){
//                 break;
//             }
//         }
//     }
//     return newArray;
// }

// console.log(arraySlice())


// const arr_one = [1, 2, 3, 4, 5]; 
// const arr_two = arr_one; 

//  console.log(arr_two);
//  console.log(arr_one === arr_two);
// arr_two.unshift(0);
//  console.log(arr_two);
// console.log(arr_one);

// const arr_three = [...arr_one];
// console.log(arr_three);
// console.log(arr_one);
// console.log(arr_one === arr_three);

// const a = [1,2,3,4];
// const b = [1,2,3,4];

// console.log(a === b);
// console.log(a == b);


// function findSum(arr, weight) {
//   let hashObject = {};
//   for (let i = 0; i < arr.length; i++) {
//     let difference = weight - arr[i];
//     if (hashObject[difference] != undefined) {
//       return [i, hashObject[weight - arr[i]]];
//     } else {
//       hashObject[arr[i]] = i;
//     }
//   }
//   return -1;
// }

// function findSum(arr, weight) {
//   for (let i = 0, arrLength = arr.length; i < arrLength; i++) {
    // these is Array i 
    // console.log(i) 
    // for (let j = i + 1; j < arrLength; j++) {
        // these is Array j
//         console.log(j)
//       if (arr[i] + arr[j] == weight) {
//         return [i, j];
//       }
//     }
//   }
//   return -1;
// }

// let arrLoop = [1,2,3,4,5];
// for( let i = 0; i < arrLoop.length; i++){
//     console.log(arrLoop[i])
// }

// console.log(findSum([1,2,4,5,6], 9))


// const arr = ["hi"];
// arr[0] = "Hello";
// console.log(arr[0]);

// arr = ["Goodbye"];
// console.log(arr)

// cars = ["Toyota", "Renault", "Volkswagen"];
// console.log(cars[3]);
// console.log(cars[-1]);

// cars[3] = "Kia";
// cars[-1] = "Fiat";
// console.log(cars);


// colors = ["black", "orange", "pink"];
// lastElement = colors[colors.length - 1];
// console.log(lastElement)

// numbers = [12, 24, 36];
// numbers[5] = 48;
// console.log(numbers.length);
// console.log("numbers", numbers);

// Create an array to use as your shopping list with 3 items: "Milk," "Bread," and"Apples."
// let shoppingList = ["Milk", "Bread", "Apples"];
// Check your list length in the console.
// console.log(shoppingList.length);
// Update "Bread" to "Bananas."
// shoppingList[3] = "Bread";
// shoppingList[4] = "Bananas";
// Output your entire list to the console.
// console.log(shoppingList)
// push is used to add element 0r values to the end of an array.
// splice is used to add values in a specified location inside the array
// splice(parameter1 and parameter2)
// parameter1 is the index at which we want to start inserting our values
// parameter2 is the number of values we want to delete starting at our previously defined starting index.

// pop removes the last element in an array
// shift removes the first element in an array
// delete is not a method but you can use it to change the value of a certain position of the array to undefined
// find(func)
// indexOf() return the index on which the value was found


// Create an empty array to use as a shopping list.
// let shoppingList =[];
//  Add Milk, Bread, and Apples to your list.
// shoppingList.push("Milk","Bread", "Apple");
// console.log(shoppingList)
//  Update "Bread" with Bananas and Eggs.
// shoppingList.splice(1, 1, "Bananas", "Eggs");
// console.log(shoppingList)
//  Remove the last item from the array and output it into the console.
//  shoppingList.pop();
// console.log(shoppingList);
//  Sort the list alphabetically.
// shoppingList.sort()
// console.log(shoppingList)
//  Find and output the index value of Milk.
// let lastList = shoppingList.lastIndexOf("Milk")
// console.log(lastList)
//  After Bananas, add Carrots and Lettuce.
// shoppingList.splice(1,0 , "Carrot", "lettuce")
// console.log(shoppingList)
//  Create a new list containing Juice and Pop.
// let fruitList = ["Juice", "Pop"]
//   Combine both lists, adding the new list twice to the end of the first list.. Get the last index value of Pop and output it to the console.. Your final list should look like this:

// let combineList = shoppingList.concat(fruitList).concat(fruitList);
// console.log(combineList);
// let lastCombine = combineList.lastIndexOf("Pop");
// console.log(lastCombine)


// Create an array containing three values: 1, 2, and 3.
// let numArray =[1, 2, 3]
// Nest the original array into a new array three times.
// let nestedArrays = [numArray, numArray, numArray];
// Output the value 2 from one of the arrays into the console
// console.log(nestedArrays[0][1])
// console.log(nestedArrays[1][1])
// console.log(nestedArrays[2][1])

// let a = [];
// let b = a;
// b.push(1)
// console.log(a.length)

// console.log(typeof null);

// let x = 10;

// (function(){
//   console.log(x);
//   let x =20
// })();

// console.log(0 == false)
// console.log(0 === false)

// const obj = {name:"JS"};
// obj.name ="Node";
// obj={};
// console.log(obj)


let a = 5;
let b = a++;
console.log(b)
// let c = ++a;
// console.log(c)
// console.log(a+b+c)


// wirte a function analyzeWord that receives a list of lowercasewords
// and return 3 keys 
//  the longest  word
//  the shortest word
// by the length of the words


// Given two strings, write a function to determine 
// if the second string is an anagram of the first, 
// An anagram is a word, phase or name formed by rearranging
//  the letters of another, such a cinema, from iceman
   


// function anagram(str1, str2){
//      for
// }



// let dog = {
//     name: "jack",
//     age: 14,
//     weight: 2.3,
//     bark()  { 
//         return "Woof Woof"+ " " + this.name;
//     }
// }

// const sound = dog.bark

// let dog2 = {
//     name: "bolt",
//     age: 10,
//     weight: 4.5,
// }

// console.log(sound.apply(dog2))

// let  one = 1 , two = 2
// console.log(one+two)

/* The code snippet is prompting the user to enter a number using the `prompt` function. The entered
value is then converted to a number using `Number()`. */
// let theNumber = Number(prompt("Pick a number"));
// console.log("Your number is the square root of " +
// theNumber * theNumber);

// let res = 1;
// for (let counter = 0; counter < 10; counter++) {
//     res = res * 2;
// }
// console.log(res)

// for (let current = 22; ; current++) {
//     if (current % 7 == 0) {
//         console.log(current);
//         break;
//     }           
// }

// let tri = "";
// for(let i = 0; i < 8; i++) {
//     console.log(tri);
//     tri += "#";
// }


// for (let i = 1; i <= 100; i++){
//     //console.log(i)
//     let fuzz = "Fuzz"
//     let buzz ="Buzz"
//     let fuzzBuzz = "FuzzBuzz"
//     if ( i % 3 == 0){
//         console.log(fuzz);
//     }
//     if(i % 5 == 0  &&! i % 3 == 0){
//         console.log(buzz)
//     }
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log(fuzzBuzz)
//     }
// }

/*Write a program that creates a string that represents an 8×8 grid, using newline
characters to separate lines. At each position of the grid there is either a space
or a "#" character. The characters should form a chessboard.
Passing this string to console.log should show something like this:
# # # #
 # # # #
# # # #
 # # # #
# # # #
 # # # #
# # # #
 # # # #
# # # #
When you have a program that generates this pattern, define a binding size
= 8 and change the program so that it works for any size, outputting a grid
of the given width and height.*/



// let chessboard = "";
// for (let i = 0; i < 8; i++){
//     let board = ""
//     for (let j = 0; j < 4; j++){
//         if (i % 2 == 0){
//             board += "# " ;
//         }else{
//             board += " #";
//         }
//     }
//     board += "\n"
//     console.log(board)
    
// }

// function power(base, exponent) {
//     if (exponent == 0){
//         return 1;
//     } else {
//         return base * power(base, exponent - 1);
//     }
// }

// console.log(power(2, 3))

// function findSolution(target) {
//     function find(start, history) {
//         if(start == target) {
//             return history;
//         }else if (start > target) {
//             return null;
//         } else {
//             return find(start + 5, `(${history} + 5)`) ??
//             find(start * 3, `(${history} * 3)`);
//         }
//     }
//     return find (1, "1");
// }

// console.log(findSolution(24));




// Challenge: Access Control System

// You are building a system that determines whether a user can access a resource.

// Each user has:
// {
//   role: "admin" | "editor" | "viewer",
//   isActive: boolean,
//   subscription: "free" | "pro" | "enterprise"
// }
// 🔥 Task

// Write a function:

// function canAccess(user, resource) {}
// The rules:
// ❌ If the user is not active, deny access immediately.
// ✅ If the user is an admin, allow access to everything.
// 📝 If the user is an editor:
// Can access "read" and "write"
// Cannot access "delete"
// 👀 If the user is a viewer:
// Can only access "read"
// 💎 Subscription rules:
// "delete" requires at least "pro"
// "write" requires at least "pro"
// "enterprise" can access everything except restricted by role
// 📥 Input Example
// const user = {
//   role: "editor",
//   isActive: true,
//   subscription: "free"
// };

// const resource = "write";
// 📤 Expected Output
// false
// 🧩 Goal

// Return:

// true  // if access is allowed
// false // if denied
// ⚠️ Twist (important)

// 👉 You must combine:

// role rules
// subscription rules
// activity status
// xpf-dbmj-xte

// function  canAccess (user, resource) {
//     let userRead = false;
//     let userWrite = false;
//     let userDelete = false;
//     if (!user.isActive) {
//         return false;
//     }
//     if(user.role === "admin"){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "free" && resource === 'read'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "pro" && resource === 'read'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "eneterprise" && resource === 'read'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "free" && resource === 'write'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "pro" && resource === 'write'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "enterprise" && resource === 'write'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "free" && resource === 'delete'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "pro" && resource === 'delete'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "admin" && user.subscription === "enterprise" && resource === 'delete'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "editor"){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = false;
//     }
//     if (user.role === "editor" && user.subscription === "free" && resource === 'read'){
//         return userWrite = false, 
//         userRead = true,
//         userDelete = false;
//     }
//     if (user.role === "editor" && user.subscription === "pro" && resource === 'read'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "editor" && user.subscription === "enterprise" && resource === 'read'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "editor" && user.subscription === "free" && resource === 'write'){
//         return userWrite = false, 
//         userRead = true,
//         userDelete = false;
//     }
//      if (user.role === "editor" && user.subscription === "pro" && resource === 'write'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "editor" && user.subscription === "enterprise" && resource === 'write'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "editor" && user.subscription === "free" && resource === 'delete'){
//         return userWrite = false, 
//         userRead = true,
//         userDelete = false;
//     }
//     if (user.role === "editor" && user.subscription === "pro" && resource === 'delete'){
//         return userWrite = true, 
//         userRead = true,
//         userDelete = true;
//     }
//     if (user.role === "viewer"){
//         return userWrite = false, 
//         userRead = true,
//         userDelete = false;
//     }

    
// }

// console.log(canAccess({role: "editor", isActive: true, } ,"read"))






// 1. Payment Processing System
// Task:


// 🧠 2. Discount Eligibility System
// Task:
// function getDiscount(user, cartTotal) {}
// Rules:
// If user is not logged in → 0% discount
// If cartTotal < 100 → 0%
// If user is "silver" → 10%
// If "gold" → 20%
// If "platinum":
// 30% if cartTotal ≥ 500
// otherwise 25%
// Max discount = 40% (cap it)
// 🧠 3. File Upload Permission
// Task:
// function canUpload(user, file) {}
// file:
// { type: "image" | "video" | "document", size: number } // size in MB
// Rules:
// If user is not active → ❌
// "free" users:
// max size = 5MB
// only "image"
// "pro" users:
// max size = 50MB
// image + document
// "enterprise":
// no size limit
// all types allowed
// 🧠 4. Login Attempt Security
// Task:
// function canLogin(user) {}
// Rules:
// If user.isLocked → ❌
// If failedAttempts ≥ 5 → lock account → ❌
// If passwordExpired → ❌
// If 2FAEnabled:
// must have is2FAVerified === true
// Otherwise → ✅
// 🧠 5. Ride Booking System (Uber-style)
// Task:
// function canBookRide(user, rideType) {}
// rideType:
// "economy" | "premium" | "luxury"
// Rules:
// If user is banned → ❌
// If wallet < 10 → ❌
// "economy" → everyone allowed
// "premium":
// only users with rating ≥ 4
// "luxury":
// rating ≥ 4.5
// AND account age > 1 year
// 🚀 Bonus Tip

// When solving these, always think:

// 1. Early exits (fail fast)
// 2. Check most restrictive conditions first
// 3. Keep logic readable (avoid deep nesting)
// Meeting and updates
