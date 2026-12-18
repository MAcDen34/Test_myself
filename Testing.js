/*
 * Programming Quiz - Navigating the Food Chain (3-8)
 *
 * Use a series of ternary operator to set the category to one of the following:
 *   - "herbivore" if an animal eats plants
 *   - "carnivore" if an animal eats animals
 *   - "omnivore" if an animal eats plants and animals
 *   - undefined if an animal doesn't eat plants or animals
 *
 * Notes
 *   - use the variables `eatsPlants` and `eatsAnimals` in your ternary expressions
 *   - `if` statements aren't allowed ;-)
 */

// const { execPath } = require("node:process");

/*
 * QUIZ REQUIREMENTS
 * - Your code should have the variables `eatsPlants`, `eatsAnimals`
 * - Your code should include ternary statements. Do not use if....else statement. 
 * - Your code should produce the expected output
 * - Your code should not be empty
 * - BE CAREFUL ABOUT THE PUNCTUATION AND THE EXACT WORDS TO BE PRINTED.
 */

// change the values of `eatsPlants` and `eatsAnimals` to test your code
// var eatsPlants = false;
// var eatsAnimals = true;

// /*
//  * Test your code agaist the followig possible input/output combinations of (`eatsPlants`, `eatsAnimals`, expected output):
//  * - (true, true, omnivore)
//  * - (false, true, carnivore)
//  * - (true, false, herbivore)
//  * - (false, false, undefined)
//  */

// var category = eatsPlants ? (eatsAnimals ? "omnivore" : "herbivore") : (eatsAnimals ? "canivore" : "undefined");

// console.log(category);

// var x = 1;

// while (x <= 20) {
//     if ((x % 3 === 0) && (x % 5 === 0)) {
//         console.log("JuliaJames");
//     } else if ( x % 3 === 0) {
//         console.log("Julia");
//     } else if (x % 5 === 0){
//         console.log("James");
//     } else {
//         console.log(x);
//     }
//     x = x + 1;
// }

/*
 * Programming Quiz: 99 Bottles of Juice (4-2)
 *
 * Use the following `while` loop to write out the song "99 bottles of juice".
 * Log the your lyrics to the console.
 *
 * Note
 *   - Each line of the lyrics needs to be logged to the same line.
 *   - The pluralization of the word "bottle" changes from "2 bottles" to "1 bottle" to "0 bottles".
 */

/*
 * QUIZ REQUIREMENTS
 * - Your code should have a variable `num` with a starting value of `99`
 * - Your code should include a `while` loop
 * - Your `while` loop should have a stop condition
 * - Your code should produce the expected output, as explained above
 * - Your code should not be empty
 * - BE CAREFUL ABOUT THE PUNCTUATION AND THE EXACT WORDS TO BE PRINTED.
 */


// var num = 99;

// while (num > 0) {
    
//     var bottleWord = "bottles";
//     if (num === 1) {
//         bottleWord = "bottle";
//     }
    
//     console.log(
//         num +" "+ bottleWord+ " of juice on the wall! " +
//         num + " " + bottleWord + " of juice! Take one down, pass it around... " +
//         (num - 1) + " " + (num - 1 === 1 ? "bottle" : "bottles") +
//         " of juice on the wall!"
// );

// num--;
// }

// var seconds = 60;

// while (seconds >= 0) {
//     if (seconds === 50) {
//         console.log("Orbiter transfers from ground to internal power");
//     } else if(seconds === 31) { 
//         console.log("Ground launch sequencer is go for auto sequence start");
//     } else if(seconds === 16) {
//         console.log("Activate launch pad sound suppression system");
//     } else if (seconds === 10) {
//         console.log("Activate main engine hydrogen burnoff system");
//     } else if (seconds === 6) {
//         console.log("Main engine start");
//     } else if (seconds === 0) {
//         console.log("Solid rocket booster ignition and liftoff!");
//     } else {
//         console.log("T-"+ seconds +" seconds");
//     }
//     seconds--;
// }

// for (var x = 0; x < 3; x = x + 1){
//     for (var y = 0; y < 2; y = y + 1){
//         console.log(x + "," + y);
//     }
// }

// for (var x = 9; x >= 1; x = x - 1) {
//     console.log("hello " + x);
// }

// var solution = 1;

// for (var i = 12; i >= 1; i--) {
//     solution *= i;
// }

// console.log(solution);

// for ( var x = 0; x <= 25; x++) {
//     for ( var y = 0; y <= x; y++) {
//         console.log( x + "-" + y);
//     }
// }

// var x = 1;

// function addTwo() {
//     var x = x + 2;
//     return x
// }

// console.log(addTwo());
// x = x + 1;
// console.log(x);

// function hi(name) {
//     return 'Hi ' + name + '!';
// }

// let h1 = hi('Selva');
// let h2 = hi('Pola');
// let x = h1 + ' ' + h2;

// console.log(x)

/*
 * Programming Quiz: Build A Triangle (5-3)
 */

/*
 * QUIZ REQUIREMENTS
 * - Your code should have a `buildTriangle()` function
 * - Your `buildTriangle()` function should take one argument (or you can say parameter)
 * - Your `laugh()` function should build the triangle as describe above
 */


// creates a line of * for a given length
// function makeLine(length) {
//     var line = "";
//     for (var j = 1; j <= length; j++) {
//         line += "* ";
//     }
//     return line + "\n";
// }

// function buildTriangle(width) {
//     var triangle = "";
//     for ( var x = 1; x <= width; x++) {
//         triangle = triangle + makeLine(x);
//     }
//     return triangle;

// }

// console.log(buildTriangle(5));
// // your code goes here.  Make sure you call makeLine() in your own code.


// // test your code by uncommenting the following line
// //console.log(buildTriangle(10));

// function expression catSays
// var catSays = function(max) {
//     var catMessage = "";
//     for (var i = 0; i < max; i++) {
//     catMessage += "meow ";
// }
//     return catMessage;
// };

// // function declaration helloCat accepting a callback
// function helloCat(callbackFunc) {
//     return "Hello " + callbackFunc(3);
// }

// // pass in catSays as a callback function
// helloCat(catSays);


// function validBraces(braces) {
//     var stack = [];

//     for (var i = 0; i < braces.length; i++) {
//         var character = braces[i];

//         // Step 1: Identify opening braces
//         if (character === "(" || character === "[" || character === "{") {
//             stack.push(character);
//         } else {

//             // Step 2: Check if the stack is empty
//             if (stack.length === 0) {
//                 return false;
//             }

//             // Step 3: Check whether the braces match
//             if (
//                 (stack[stack.length - 1] === "[" && character === "]") ||
//                 (stack[stack.length - 1] === "(" && character === ")") ||
//                 (stack[stack.length - 1] === "{" && character === "}")
//             ) {
//                 stack.pop();
//             } else {
//                 return false;
//             }
//         }
//     }

//     // Step 4: Check if all opening braces were closed
//     return stack.length === 0;
// }

// console.log(validBraces("()"));       // true
// console.log(validBraces("()[]{}"));   // true
// console.log(validBraces("([{}])"));   // true
// console.log(validBraces("(]"));       // false
// console.log(validBraces("([)]"));     // false
// console.log(validBraces("((("));      // false


// function sortArray(array) {
//     var oddNumbers = [];

//     for (var i = 0; i< array.length; i++) {
//         if (array[i] % 2 !== 0 ) {
//             oddNumbers.push(array[i]);
//         }
//     }

//    //sort the oddNumbers

//     oddNumbers.sort(function(a,b){
//         return a-b;
//     });

//     var oddIndex = 0;

//     for (var k = 0; k < array.length; k++) {
//         if (array[k] % 2 !== 0) {
//             array[k] = oddNumbers[oddIndex];
//             oddIndex++;
//         }
//     }

//     return array;
// }

// console.log(sortArray([5,3,1,2,8,7]));


/* Write Number in Expanded Form
You will be given a number and you will need to return it as a string in Expanded Form. For example:

12 --> "10 + 2"
45 --> "40 + 5"
70304 --> "70000 + 300 + 4"
NOTE: All numbers will be whole numbers greater than 0. */

// function expandedForm(num) {
//     var digits = String(num);
//     var result = [];

//     for(var i = 0; i < digits.length; i++) {
//         var multiplier = Math.pow(10, digits.length - i - 1);
//         var value = Number(digits[i]) * multiplier;
    
//         if(value !== 0) {
//             result.push(value);
//     }
// }
//     return result.join(" + ");
// }

// console.log(expandedForm(70304));

/* Description:
This time we want to write calculations using functions and get the results. Let's have a look at some examples:

seven(times(five()));   //  must return 35
four(plus(nine()));     //  must return 13
eight(minus(three()));  //  must return 5
six(dividedBy(two()));  //  must return 3
Requirements:

There must be a function for each number from 0 ("zero") to 9 ("nine")
There must be a function for each of the following mathematical operations: plus, minus, times, dividedBy
Each calculation consist of exactly one operation and two numbers
The most outer function represents the left operand, the most inner function represents the right operand
Division should be integer division. For example, this should return 2, not 2.666666...:
eight(dividedBy(three())); */

// function zero(operation) {
//     return operation ? operation(0) : 0;
// }

// function one(operation) {
//     return operation ? operation(1) : 1;
// }

// function two(operation) {
//     return operation ? operation(2) : 2;
// }

// function three(operation) {
//     return operation ? operation(3) : 3;
// }

// function four(operation) {
//     return operation ? operation(4) : 4;
// }

// function five(operation) {
//     return operation ? operation(5) : 5;
// }

// function six(operation) {
//     return operation ? operation(6) : 6;
// }

// function seven(operation) {
//     return operation ? operation(7) : 7;
// }

// function eight(operation) {
//     return operation ? operation(8) : 8;
// }

// function nine(operation) {
//     return operation ? operation(9) : 9;
// }

// function plus(right) {
//     return function(left) {
//         return left + right;
//     };
// }

// function minus(right) {
//     return function(left) {
//         return left - right;
//     };
// }

// function times(right) {
//     return function(left) {
//         return left * right;
//     };
// }

// function dividedBy(right) {
//     return function(left) {
//         return Math.floor(left / right);
//     };
// }

// var donuts = ["glazed", "chocolate frosted", "Boston creme", "glazed cruller", "cinnamon sugar", "sprinkled", "powdered"];

// donuts.pop(); // pops "powdered" off the end of the `donuts` array
// donuts.pop();
// donuts.pop();
// donuts.pop();
// donuts.push(true);
// console.log(donuts);

// var donuts = ["glazed", "chocolate frosted", "Boston creme", "glazed cruller"];
// donuts.splice(-1, -2,"vanilla flovered"); // removes "chocolate frosted" at index 1 and adds "chocolate cruller" and "creme de leche" starting at index 1

// console.log(donuts);

/*
 * Programming Quiz: Colors of the Rainbow (6-4)
 *
 * Use only the splice() method to modify the rainbow variable:
 *  - remove "Blackberry"
 *  - add "Yellow" and "Green"
 *  - add "Purple"
 */

// var rainbow = ['Red', 'Orange', 'Blackberry', 'Blue'];

// // your code goes here

// rainbow.splice(2,1,"Yellow","Green");
// rainbow.splice(5,0,"Purple")
// console.log(rainbow);

// // indexOf() method

// var names = ["John", "Mary", "David"];

// console.log(names.indexOf("Mary")); // 1
// console.log(names.indexOf("David")); // 2
// console.log(names.indexOf("Denzel")); // -1

// var numbers = [5, 10, 15, 20];

// var result = numbers.filter(function(number) {
//     return number > 5;
// });

// console.log(result); 

// concat() method

// var first = [1, 2];
// var second = [3, 4];
// var third = [5,6];

// var combined = first.concat(second,third);

// console.log(combined);
// [1, 2, 3, 4]

// var passengers = ["John", "Mary", "David", "Sarah"];

// passengers.forEach(function(passanger, index) {
//     console.log(index + ": " +passanger)
// });

/*
 * Programming Quiz: Another Type of Loop (6-8)
 * QUIZ REQUIREMENTS
 * Use the existing `test` variable and write a `forEach` loop
 * that adds 100 to each number that is divisible by 3.
 *
 * Things to note:
 *  - Inside the loop, you must use an `if` statement to verify code is divisible by 3
 *  - Inside the loop, you can updade an element ONLY by using the arrayName[index]
 *  - Outside the loop, you can use `console.log` to verify the `test` variable 
 */

var test = [12, 929, 11, 3, 199, 1000, 7, 1, 24, 37, 4,
    19, 300, 3775, 299, 36, 209, 148, 169, 299,
    6, 109, 20, 58, 139, 59, 3, 1, 139
];

// Write your code here

test.forEach(function(num, index) {
    if(num % 3 === 0) {
        test[index] += 100;
    }
});

console.log(test);
