// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0-> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.
function sum(n) {
  if (typeof n!== "number" || n% 1 !== 0) {
    return "The value passed is not a number";
  }
  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4)-> 4*3*2*1 //output 24
function factorial(number) {
  if (typeof number !== "number" || number < 0 || number % 1 !== 0) {
    return "The value passed is not a valid non-negative integer";
  }
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result *= i;
  }
  return result;
}

// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25
function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    const sum1 = args[0] + args[1];
    const sum2 = args[2] + args[3];
    return sum1 / sum2;
  }
  return "Wrong number of arguments";
}
// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
const ogArray = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];
for (let i = 0; i < ogArray.length; i++) {
  if (ogArray[i] % 2 !== 0) {
    oddNumbers.push(ogArray[i]);
  }
}
oddNumbers.sort((a, b) => a - b);
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
const me = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  favouriteColour: "blue",
  dreamCar: "Tesla Model S",
};

// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "Pizza";

// TODO: . Now delete the age property from the object.
delete me.age;
