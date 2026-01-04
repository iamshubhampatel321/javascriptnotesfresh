export const javascriptData = [
  // MODULE 1: Introduction to JavaScript
  {
    icon: '🚀',
    title: 'MODULE 1: Introduction to JavaScript',
    description: 'Start your coding journey! Learn what JavaScript is and why it\'s awesome!',
    funFact: 'JavaScript was created in just 10 days! A programmer named Brendan Eich made it in 1995. Now millions of websites use it!',
    topics: [
      {
        emoji: '🎯',
        title: 'What is JavaScript?',
        subtitle: 'The magic behind interactive websites',
        description: 'JavaScript is like a magic wand for websites! It makes websites come alive with animations, games, and cool effects. While HTML is like the skeleton and CSS is like the clothes, JavaScript is like the brain that makes everything move and think!',
        keyPoints: [
          'JavaScript makes websites interactive (like buttons that do things when you click)',
          'HTML builds the structure, CSS makes it pretty, JavaScript makes it DO stuff',
          'It\'s a scripting language - it runs commands one by one like following a recipe',
          'Can run in browsers (client-side) or on servers (server-side)',
        ],
        examples: [
          {
            label: 'Simple alert example',
            code: `// This shows a popup message!
alert("Hello! Welcome to JavaScript! 🎉");

// This writes on the page
document.write("JavaScript is awesome!");`,
          },
        ],
        tryIt: 'Open your browser console (F12) and type: alert("I am learning JavaScript!") then press Enter!',
      },
      {
        emoji: '📚',
        title: 'History & Evolution',
        subtitle: 'How JavaScript grew up',
        description: 'JavaScript started simple and grew into a super powerful language! ES5 was the old version, but ES6 (made in 2015) added tons of cool new features that make coding easier and more fun!',
        keyPoints: [
          'ES5 (2009) - The old but reliable version',
          'ES6/ES2015 - The big upgrade with lots of new powers!',
          'New versions come out every year with new features',
          'Modern JavaScript is called ES6+ (ES6 and newer)',
        ],
        examples: [
          {
            label: 'Old way (ES5) vs New way (ES6)',
            code: `// OLD WAY (ES5)
var name = "Alex";
function sayHi() {
  return "Hi " + name;
}

// NEW WAY (ES6) - cooler and shorter!
const name = "Alex";
const sayHi = () => \`Hi \${name}\`;`,
          },
        ],
        tryIt: 'ES6 makes coding faster and easier! You\'ll learn all the cool tricks!',
      },
      {
        emoji: '⚡',
        title: 'How JavaScript Runs',
        subtitle: 'Understanding the JavaScript engine',
        description: 'When you write JavaScript code, the browser reads it and runs it super fast! It uses special programs called "engines" (like V8 in Chrome) that understand and execute your code. JavaScript does one thing at a time (single-threaded) like reading a book - one page at a time!',
        keyPoints: [
          'JavaScript engines (like V8) are like super-fast readers',
          'Code runs line by line, from top to bottom',
          'JavaScript is single-threaded - does one thing at a time',
          'But it can still do multiple tasks using async programming (you\'ll learn later!)',
        ],
        examples: [
          {
            label: 'Code runs in order',
            code: `console.log("First! 1️⃣");
console.log("Second! 2️⃣");
console.log("Third! 3️⃣");

// Output will always be in order:
// First! 1️⃣
// Second! 2️⃣
// Third! 3️⃣`,
          },
        ],
      },
    ],
  },

  // MODULE 2: Setup & Syntax
  {
    icon: '⚙️',
    title: 'MODULE 2: Setup & Syntax',
    description: 'Learn how to write and organize your JavaScript code!',
    funFact: 'You can write JavaScript in 3 different places in your HTML! Inside tags, in the <head> section, or in separate files!',
    topics: [
      {
        emoji: '📝',
        title: 'Adding JavaScript to HTML',
        subtitle: '3 ways to use JavaScript',
        description: 'Just like you can draw on paper in different ways, you can add JavaScript to your website in different ways! Each method is useful for different situations.',
        keyPoints: [
          'Inline: Write JavaScript directly in HTML tags (quick but messy)',
          'Internal: Write JavaScript in <script> tags (good for small scripts)',
          'External: Write JavaScript in separate .js files (best for big projects!)',
          'defer makes script wait until page loads, async loads script in background',
        ],
        examples: [
          {
            label: 'Inline JavaScript (not recommended)',
            code: `<button onclick="alert('You clicked me! 🎉')">
  Click Me!
</button>`,
          },
          {
            label: 'Internal JavaScript',
            code: `<!DOCTYPE html>
<html>
<head>
  <script>
    function sayHello() {
      alert("Hello from inside! 👋");
    }
  </script>
</head>
<body>
  <button onclick="sayHello()">Click</button>
</body>
</html>`,
          },
          {
            label: 'External JavaScript (BEST!)',
            code: `<!-- In your HTML file -->
<script src="script.js" defer></script>

<!-- In script.js file -->
console.log("I'm from an external file! 📁");`,
          },
        ],
        tryIt: 'Try creating your own HTML file and add a <script> tag that shows an alert when the page loads!',
      },
      {
        emoji: '✍️',
        title: 'Basic Syntax Rules',
        subtitle: 'The grammar of JavaScript',
        description: 'Just like English has grammar rules, JavaScript has syntax rules! Following these rules helps the computer understand what you want it to do.',
        keyPoints: [
          'Statements are instructions that tell JavaScript what to do',
          'Semicolons (;) mark the end of statements (like periods in sentences)',
          'JavaScript is case-sensitive: "name" and "Name" are different!',
          'Comments are notes for humans - the computer ignores them',
        ],
        examples: [
          {
            label: 'Statements and semicolons',
            code: `// Each line is a statement
let age = 10;
let name = "Sarah";
console.log("My age is " + age);

// Semicolons are optional but good practice
let x = 5
let y = 10  // This works too!`,
          },
          {
            label: 'Case sensitivity matters!',
            code: `let myName = "Alex";
let MyName = "Sarah";
let MYNAME = "Jordan";

// These are THREE different variables!
console.log(myName);  // "Alex"
console.log(MyName);  // "Sarah"`,
          },
          {
            label: 'Comments - notes for yourself',
            code: `// This is a single-line comment
// Comments help you remember what code does

/* This is a 
   multi-line comment
   for longer notes! */

let score = 100;  // You can also comment after code`,
          },
        ],
        tryIt: 'Practice writing comments in your code! It\'s like leaving helpful notes for your future self!',
      },
    ],
  },

  // MODULE 3: Variables & Data Types
  {
    icon: '📦',
    title: 'MODULE 3: Variables & Data Types',
    description: 'Learn about containers that store information!',
    funFact: 'Variables are like labeled boxes - you can put different things inside and change them later! The box\'s label stays the same, but what\'s inside can change!',
    topics: [
      {
        emoji: '🎁',
        title: 'Variables: var, let, const',
        subtitle: 'Three ways to store data',
        description: 'Variables are like containers with names! You can put data inside and use it later. Think of them like labeled jars - one might hold cookies (numbers), another might hold candy (text)!',
        keyPoints: [
          'var - The old way (don\'t use it much anymore)',
          'let - For values that can change (like your age)',
          'const - For values that never change (like your birthday)',
          'Always use const first, only use let if the value needs to change',
        ],
        examples: [
          {
            label: 'Creating variables',
            code: `// let - can change later
let playerScore = 0;
playerScore = 10;  // Changed it!
playerScore = 20;  // Changed again!

// const - cannot change (constant)
const playerName = "SuperKid";
// playerName = "Other";  // ❌ ERROR! Can't change const

// var - old way (avoid using)
var oldWay = "I'm old school";`,
          },
          {
            label: 'When to use let vs const',
            code: `// Use CONST for things that don't change
const PI = 3.14159;
const MY_BIRTHDAY = "January 1";
const GAME_TITLE = "Super Adventure";

// Use LET for things that change
let health = 100;
let score = 0;
let currentLevel = 1;

health = health - 10;  // Health decreases
score = score + 50;    // Score increases`,
          },
        ],
        tryIt: 'Create a variable for your age using let, and one for your name using const. Try changing both - what happens?',
      },
      {
        emoji: '🎨',
        title: 'Data Types',
        subtitle: 'Different kinds of data',
        description: 'JavaScript has different types of data, like different types of toys! Numbers for counting, strings for words, booleans for yes/no, and more!',
        keyPoints: [
          'Number - for counting and math (42, 3.14, -5)',
          'String - for text and words ("hello", \'world\')',
          'Boolean - for true/false (like yes/no questions)',
          'Undefined - when something has no value yet',
          'Null - when you intentionally want "nothing"',
          'Object - for complex data (we\'ll learn later!)',
          'Array - for lists of things',
        ],
        examples: [
          {
            label: 'All the data types!',
            code: `// NUMBER - for math and counting
let age = 10;
let price = 9.99;
let temperature = -5;

// STRING - for text (use quotes)
let name = "Emma";
let message = 'Hello World!';
let emoji = "🎮";

// BOOLEAN - true or false
let isHappy = true;
let isRaining = false;
let hasWings = false;

// UNDEFINED - no value assigned yet
let myVariable;
console.log(myVariable);  // undefined

// NULL - intentionally empty
let emptyBox = null;

// Check type with typeof
console.log(typeof age);      // "number"
console.log(typeof name);     // "string"
console.log(typeof isHappy);  // "boolean"`,
          },
        ],
        tryIt: 'Create variables with each data type! Use console.log(typeof variable) to check what type each one is!',
      },
      {
        emoji: '🔄',
        title: 'Type Conversion',
        subtitle: 'Changing one type to another',
        description: 'Sometimes you need to change data from one type to another - like turning the number 5 into the text "5"! JavaScript can do this automatically (implicit) or when you tell it to (explicit).',
        keyPoints: [
          'Implicit conversion - JavaScript changes types automatically',
          'Explicit conversion - YOU change the type on purpose',
          'Number() turns things into numbers',
          'String() turns things into text',
          'Boolean() turns things into true/false',
        ],
        examples: [
          {
            label: 'Implicit conversion (automatic)',
            code: `// JavaScript converts automatically
let result = "5" + 3;
console.log(result);  // "53" (turned 3 into "3")

let math = "10" - 5;
console.log(math);  // 5 (turned "10" into 10)

// Be careful! This can be confusing
console.log("5" + 3);   // "53" (string)
console.log("5" - 3);   // 2 (number)`,
          },
          {
            label: 'Explicit conversion (you control it)',
            code: `// Turn string into number
let stringNum = "42";
let realNum = Number(stringNum);
console.log(realNum + 8);  // 50

// Turn number into string
let num = 100;
let text = String(num);
console.log(text + " points");  // "100 points"

// Turn things into boolean
Boolean(1);       // true
Boolean(0);       // false
Boolean("hi");    // true
Boolean("");      // false`,
          },
        ],
        tryIt: 'Try adding "5" + "5" and Number("5") + Number("5"). See the difference?',
      },
    ],
  },

  // MODULE 4: Operators
  {
    icon: '➕',
    title: 'MODULE 4: Operators',
    description: 'Math symbols and comparison tools!',
    funFact: 'The + operator is special - it can add numbers OR join text together! 5 + 5 = 10, but "5" + "5" = "55"!',
    topics: [
      {
        emoji: '🔢',
        title: 'Arithmetic Operators',
        subtitle: 'Math in JavaScript',
        description: 'These are the math symbols you know from school! Plus, minus, multiply, divide, and some special new ones!',
        keyPoints: [
          '+ for addition (and joining strings)',
          '- for subtraction',
          '* for multiplication',
          '/ for division',
          '% for remainder (modulo)',
          '** for power (like 2³)',
        ],
        examples: [
          {
            label: 'Basic math operations',
            code: `// Addition
let sum = 10 + 5;          // 15
let text = "Hello" + " " + "World";  // "Hello World"

// Subtraction
let difference = 20 - 8;   // 12

// Multiplication
let product = 6 * 7;       // 42

// Division
let quotient = 100 / 5;    // 20

// Remainder (modulo) - what's left over
let remainder = 17 % 5;    // 2 (17 ÷ 5 = 3 remainder 2)

// Power (exponent)
let squared = 5 ** 2;      // 25 (5 × 5)
let cubed = 2 ** 3;        // 8 (2 × 2 × 2)`,
          },
          {
            label: 'Increment and Decrement',
            code: `// Increment (add 1)
let score = 10;
score++;  // Now score is 11
score++;  // Now score is 12

// Decrement (subtract 1)
let lives = 3;
lives--;  // Now lives is 2
lives--;  // Now lives is 1

// Same as:
score = score + 1;
lives = lives - 1;`,
          },
        ],
        tryIt: 'Try using % (modulo) to check if a number is even or odd! If number % 2 equals 0, it\'s even!',
      },
      {
        emoji: '⚖️',
        title: 'Comparison Operators',
        subtitle: 'Comparing values',
        description: 'These operators help you compare things and get true or false answers! Like asking "Is 5 bigger than 3?" (true) or "Is 10 equal to 5?" (false)',
        keyPoints: [
          '== checks if values are equal (loose)',
          '=== checks if values AND types are equal (strict - USE THIS!)',
          '!= not equal (loose)',
          '!== not equal (strict)',
          '> greater than, < less than',
          '>= greater or equal, <= less or equal',
        ],
        examples: [
          {
            label: 'Comparison examples',
            code: `// Equal comparisons
console.log(5 == 5);      // true
console.log(5 == "5");    // true (converts "5" to 5)
console.log(5 === "5");   // false (different types!)
console.log(5 === 5);     // true (same value and type)

// Greater and less than
console.log(10 > 5);      // true
console.log(3 < 8);       // true
console.log(5 >= 5);      // true
console.log(4 <= 2);      // false

// Not equal
console.log(5 != 3);      // true
console.log(5 !== "5");   // true (different types)`,
          },
          {
            label: 'Real world example',
            code: `let myAge = 10;
let requiredAge = 13;

// Check if old enough
let canPlay = myAge >= requiredAge;
console.log(canPlay);  // false

// Check if scores match
let player1Score = 100;
let player2Score = 100;
let isTied = player1Score === player2Score;
console.log(isTied);  // true`,
          },
        ],
        tryIt: 'Always use === instead of ==! It\'s safer and prevents weird bugs!',
      },
      {
        emoji: '🎯',
        title: 'Logical Operators',
        subtitle: 'Combining conditions',
        description: 'Logical operators let you combine multiple true/false questions! Like "Am I old enough AND do I have permission?" Both need to be true!',
        keyPoints: [
          '&& (AND) - both conditions must be true',
          '|| (OR) - at least one condition must be true',
          '! (NOT) - flips true to false and false to true',
        ],
        examples: [
          {
            label: 'AND, OR, NOT',
            code: `// AND (&&) - both must be true
let age = 10;
let hasTicket = true;
let canEnter = age >= 8 && hasTicket;
console.log(canEnter);  // true

// OR (||) - at least one must be true
let isWeekend = true;
let isHoliday = false;
let canSleepIn = isWeekend || isHoliday;
console.log(canSleepIn);  // true

// NOT (!) - flips the value
let isRaining = false;
let isSunny = !isRaining;
console.log(isSunny);  // true`,
          },
          {
            label: 'Combining multiple conditions',
            code: `let temperature = 75;
let isSunny = true;
let hasFreetime = true;

// Perfect day for park?
let perfectForPark = temperature > 70 && 
                     temperature < 85 && 
                     isSunny && 
                     hasFreetime;
                     
console.log(perfectForPark);  // true!`,
          },
        ],
        tryIt: 'Think of your own conditions! Like "Can I play games?" = "Homework done AND parents said yes"',
      },
      {
        emoji: '❓',
        title: 'Ternary Operator',
        subtitle: 'Quick if-else in one line',
        description: 'The ternary operator is a super short way to write if-else! It\'s like asking a question and getting one of two answers.',
        keyPoints: [
          'Format: condition ? valueIfTrue : valueIfFalse',
          'It\'s a shortcut for simple if-else statements',
          'Great for assigning values based on conditions',
        ],
        examples: [
          {
            label: 'Ternary operator',
            code: `// Long way with if-else
let age = 10;
let ticket;
if (age < 12) {
  ticket = "Child";
} else {
  ticket = "Adult";
}

// Short way with ternary!
let ticket = age < 12 ? "Child" : "Adult";
console.log(ticket);  // "Child"

// More examples
let score = 85;
let grade = score >= 90 ? "A" : "B";

let isRaining = true;
let activity = isRaining ? "Stay inside" : "Go outside";`,
          },
        ],
        tryIt: 'Use ternary to set a message: let msg = score > 50 ? "You won!" : "Try again!";',
      },
    ],
  },

  // MODULE 5: Control Flow
  {
    icon: '🔀',
    title: 'MODULE 5: Control Flow',
    description: 'Make decisions and repeat actions!',
    funFact: 'A loop can run code thousands of times in less than a second! Computers are super fast!',
    topics: [
      {
        emoji: '🚦',
        title: 'If, Else If, Else',
        subtitle: 'Making decisions in code',
        description: 'if statements let your code make choices! Like "If it\'s raining, bring umbrella. Else, bring sunglasses!" Your code can think and decide what to do!',
        keyPoints: [
          'if - runs code only if condition is true',
          'else if - checks another condition if first was false',
          'else - runs if all other conditions were false',
          'You can have many else if statements',
        ],
        examples: [
          {
            label: 'Basic if-else',
            code: `let score = 85;

if (score >= 90) {
  console.log("Amazing! A grade! 🌟");
} else if (score >= 80) {
  console.log("Great job! B grade! 👏");
} else if (score >= 70) {
  console.log("Good! C grade! 👍");
} else {
  console.log("Keep practicing! 💪");
}`,
          },
          {
            label: 'Real world example',
            code: `let weather = "sunny";

if (weather === "rainy") {
  console.log("Take an umbrella! ☔");
} else if (weather === "sunny") {
  console.log("Wear sunglasses! 😎");
} else if (weather === "snowy") {
  console.log("Wear a warm coat! 🧥");
} else {
  console.log("Check the weather! 🌤️");
}`,
          },
        ],
        tryIt: 'Create an if-else that checks your age and prints different messages for different age ranges!',
      },
      {
        emoji: '🎮',
        title: 'Switch Statement',
        subtitle: 'Multiple choice selector',
        description: 'Switch is like a multiple choice question! Instead of many if-else statements, switch lets you check one value against many options.',
        keyPoints: [
          'switch checks one value against many cases',
          'break stops the switch after a match',
          'default runs if no cases match (like else)',
          'Good when checking one variable against many values',
        ],
        examples: [
          {
            label: 'Switch statement',
            code: `let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of school week! 📚");
    break;
  case "Friday":
    console.log("Almost weekend! 🎉");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend! Time to play! 🎮");
    break;
  default:
    console.log("It's a regular day! 📅");
}`,
          },
          {
            label: 'Game menu example',
            code: `let choice = 2;

switch (choice) {
  case 1:
    console.log("Starting new game...");
    break;
  case 2:
    console.log("Loading saved game...");
    break;
  case 3:
    console.log("Opening settings...");
    break;
  case 4:
    console.log("Exiting game...");
    break;
  default:
    console.log("Invalid choice!");
}`,
          },
        ],
        tryIt: 'Make a switch statement for different seasons and what activity to do in each!',
      },
      {
        emoji: '🔁',
        title: 'Loops: for, while, do-while',
        subtitle: 'Repeating code',
        description: 'Loops let you repeat code without writing it many times! Like saying "jump 10 times" instead of saying "jump" 10 times separately!',
        keyPoints: [
          'for loop - when you know how many times to repeat',
          'while loop - repeats while condition is true',
          'do-while - runs at least once, then checks condition',
          'break stops the loop early',
          'continue skips to next iteration',
        ],
        examples: [
          {
            label: 'For loop - counting',
            code: `// Count from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
// Output: Count: 1, Count: 2, Count: 3, Count: 4, Count: 5

// Countdown!
for (let i = 5; i >= 1; i--) {
  console.log(i + "...");
}
console.log("Blast off! 🚀");`,
          },
          {
            label: 'While loop',
            code: `// While loops check condition first
let lives = 3;

while (lives > 0) {
  console.log("You have " + lives + " lives left");
  lives--;
}
console.log("Game Over!");`,
          },
          {
            label: 'Do-while loop',
            code: `// Do-while runs at least once
let answer;

do {
  answer = prompt("What is 2 + 2?");
} while (answer !== "4");

console.log("Correct! 🎉");`,
          },
          {
            label: 'Break and continue',
            code: `// Break - stop the loop
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;  // Stop at 5
  }
  console.log(i);
}
// Prints: 1, 2, 3, 4

// Continue - skip to next iteration
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;  // Skip 3
  }
  console.log(i);
}
// Prints: 1, 2, 4, 5`,
          },
        ],
        tryIt: 'Use a for loop to print "I love JavaScript!" 10 times!',
      },
      {
        emoji: '🎪',
        title: 'For...in and For...of',
        subtitle: 'Special loops for arrays and objects',
        description: 'These are special loops! for...of loops through array items, and for...in loops through object properties. Like going through your backpack item by item!',
        keyPoints: [
          'for...of - loops through array values',
          'for...in - loops through object keys/properties',
          'Much easier than counting with regular for loops',
        ],
        examples: [
          {
            label: 'For...of with arrays',
            code: `let fruits = ["🍎", "🍌", "🍊", "🍇"];

// Old way
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// New way - easier!
for (let fruit of fruits) {
  console.log(fruit);
}
// Prints each emoji`,
          },
          {
            label: 'For...in with objects',
            code: `let player = {
  name: "Alex",
  score: 100,
  level: 5
};

for (let key in player) {
  console.log(key + ": " + player[key]);
}
// Prints:
// name: Alex
// score: 100
// level: 5`,
          },
        ],
        tryIt: 'Create an array of your favorite things and use for...of to print each one!',
      },
    ],
  },

  // MODULE 6: Functions
  {
    icon: '⚡',
    title: 'MODULE 6: Functions',
    description: 'Reusable blocks of code - like creating your own commands!',
    funFact: 'Functions are like recipes! You write the recipe once, then you can cook it anytime by just calling its name!',
    topics: [
      {
        emoji: '🎯',
        title: 'Function Basics',
        subtitle: 'Creating your own commands',
        description: 'Functions are named blocks of code that you can run anytime! Instead of writing the same code over and over, you write it once in a function and call it whenever you need it!',
        keyPoints: [
          'Functions are reusable pieces of code',
          'Parameters are like ingredients you give the function',
          'Return sends a result back',
          'Call the function by using its name with ()',
        ],
        examples: [
          {
            label: 'Basic function',
            code: `// Creating a function
function sayHello() {
  console.log("Hello! 👋");
}

// Using (calling) the function
sayHello();  // "Hello! 👋"
sayHello();  // "Hello! 👋"
sayHello();  // "Hello! 👋"`,
          },
          {
            label: 'Functions with parameters',
            code: `// Function with one parameter
function greet(name) {
  console.log("Hello, " + name + "! 🎉");
}

greet("Emma");   // "Hello, Emma! 🎉"
greet("Alex");   // "Hello, Alex! 🎉"

// Function with multiple parameters
function add(a, b) {
  return a + b;
}

let sum = add(5, 3);
console.log(sum);  // 8`,
          },
          {
            label: 'Return statement',
            code: `// Return sends value back
function multiply(x, y) {
  return x * y;
}

let result = multiply(4, 5);
console.log(result);  // 20

// Use returned value in other calculations
let total = multiply(3, 3) + 10;
console.log(total);  // 19`,
          },
        ],
        tryIt: 'Create a function called favorite() that takes a thing and prints "My favorite is [thing]!"',
      },
      {
        emoji: '🏹',
        title: 'Arrow Functions',
        subtitle: 'Modern shorter syntax',
        description: 'Arrow functions are a shorter, cooler way to write functions! They use => (looks like an arrow) and are perfect for quick, simple functions.',
        keyPoints: [
          'Arrow functions use => syntax',
          'Shorter and cleaner than regular functions',
          'Great for simple operations',
          'If one line, you can skip { } and return',
        ],
        examples: [
          {
            label: 'Arrow function syntax',
            code: `// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function - same thing!
const add = (a, b) => {
  return a + b;
};

// Even shorter! (one line, no return needed)
const add = (a, b) => a + b;

// One parameter? Skip the ()
const double = x => x * 2;
console.log(double(5));  // 10`,
          },
          {
            label: 'Real examples',
            code: `// Greeting
const greet = name => "Hello, " + name + "!";
console.log(greet("Sarah"));  // "Hello, Sarah!"

// Check if number is even
const isEven = num => num % 2 === 0;
console.log(isEven(4));   // true
console.log(isEven(7));   // false

// Multiple lines need { }
const describePet = (name, type) => {
  const message = name + " is a " + type;
  return message + "! 🐾";
};`,
          },
        ],
        tryIt: 'Try converting your functions to arrow functions! They\'re shorter and look cooler!',
      },
      {
        emoji: '🎁',
        title: 'Default Parameters & Rest',
        subtitle: 'Advanced function features',
        description: 'Default parameters give your function backup values if nothing is provided! Rest parameters let you accept unlimited arguments!',
        keyPoints: [
          'Default parameters have fallback values',
          'Rest parameters (...) collect all extra arguments',
          'Rest makes arrays of remaining arguments',
        ],
        examples: [
          {
            label: 'Default parameters',
            code: `// With default value
function greet(name = "Friend") {
  console.log("Hello, " + name + "!");
}

greet("Alex");    // "Hello, Alex!"
greet();          // "Hello, Friend!" (uses default)

// Multiple defaults
const power = (base, exponent = 2) => base ** exponent;
console.log(power(5));     // 25 (5²)
console.log(power(5, 3));  // 125 (5³)`,
          },
          {
            label: 'Rest parameters',
            code: `// Collect all numbers into array
function addAll(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log(addAll(1, 2, 3));        // 6
console.log(addAll(5, 10, 15, 20));  // 50
console.log(addAll(1));              // 1

// Combine with regular parameters
function introduce(greeting, ...names) {
  console.log(greeting + " " + names.join(" and "));
}
introduce("Hello", "Emma", "Alex", "Sarah");
// "Hello Emma and Alex and Sarah"`,
          },
        ],
        tryIt: 'Create a function that multiplies any amount of numbers together using rest parameters!',
      },
      {
        emoji: '🔄',
        title: 'Callbacks & Higher-Order Functions',
        subtitle: 'Functions using other functions',
        description: 'A callback is a function you pass to another function! Higher-order functions are functions that take other functions as parameters or return functions. Sounds confusing but it\'s super useful!',
        keyPoints: [
          'Callback - a function passed as an argument',
          'Higher-order function - takes or returns functions',
          'Very powerful and used everywhere in JavaScript',
        ],
        examples: [
          {
            label: 'Basic callback',
            code: `// Function that takes another function
function doHomework(subject, callback) {
  console.log("Starting " + subject + " homework...");
  callback();
}

// Pass a function as argument
doHomework("Math", function() {
  console.log("Finished homework! 🎉");
});

// With arrow function
doHomework("Science", () => {
  console.log("Time to play! 🎮");
});`,
          },
          {
            label: 'Higher-order functions',
            code: `// Function that returns a function
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15

// Real world: array methods use callbacks!
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(num => {
  console.log(num * 2);
});`,
          },
        ],
        tryIt: 'Callbacks are used in setTimeout, array methods, and event listeners - you\'ll use them all the time!',
      },
    ],
  },

  // MODULE 7: Strings
  {
    icon: '📝',
    title: 'MODULE 7: Strings & String Methods',
    description: 'Working with text and words!',
    funFact: 'You can use emojis in strings! "Hello 🌍" is a perfectly valid JavaScript string!',
    topics: [
      {
        emoji: '✍️',
        title: 'String Basics',
        subtitle: 'Creating and using text',
        description: 'Strings are text in JavaScript! You can use single quotes \' \', double quotes " ", or backticks ` ` to create them. Backticks are special - they let you embed variables!',
        keyPoints: [
          'Strings are text wrapped in quotes',
          'Single and double quotes work the same',
          'Backticks (` `) create template literals',
          'Template literals let you embed ${variables}',
          'Escape characters like \\n make new lines',
        ],
        examples: [
          {
            label: 'Different ways to create strings',
            code: `// Single quotes
let message1 = 'Hello!';

// Double quotes
let message2 = "Hello!";

// Template literals (backticks) - BEST!
let name = "Emma";
let age = 10;
let message3 = \`My name is \${name} and I'm \${age} years old!\`;
console.log(message3);
// "My name is Emma and I'm 10 years old!"`,
          },
          {
            label: 'Escape characters',
            code: `// New line
let poem = "Roses are red\\nViolets are blue";
console.log(poem);

// Tab
let data = "Name:\\tEmma\\nAge:\\t10";
console.log(data);

// Include quotes in string
let quote = "She said \\"Hello!\\"";
let quote2 = 'It\\'s a beautiful day!';`,
          },
          {
            label: 'String concatenation',
            code: `// Old way - with +
let firstName = "Emma";
let lastName = "Smith";
let fullName = firstName + " " + lastName;

// New way - template literals
let fullName = \`\${firstName} \${lastName}\`;

// Do math in template literals
let x = 5;
let y = 3;
console.log(\`\${x} + \${y} = \${x + y}\`);
// "5 + 3 = 8"`,
          },
        ],
        tryIt: 'Use template literals to make a sentence about yourself with your name, age, and favorite hobby!',
      },
      {
        emoji: '🔧',
        title: 'String Methods',
        subtitle: 'Tools to manipulate text',
        description: 'String methods are like special tools that let you change, search, and modify text! You can make text uppercase, find words, replace parts, and more!',
        keyPoints: [
          '.length gives the number of characters',
          '.toUpperCase() and .toLowerCase() change case',
          '.slice() cuts out a piece of string',
          '.replace() swaps text',
          '.trim() removes extra spaces',
          '.split() turns string into array',
        ],
        examples: [
          {
            label: 'Common string methods',
            code: `let text = "  Hello World!  ";

// Length
console.log(text.length);  // 16 (includes spaces!)

// Change case
console.log(text.toUpperCase());  // "  HELLO WORLD!  "
console.log(text.toLowerCase());  // "  hello world!  "

// Remove spaces from ends
console.log(text.trim());  // "Hello World!"

// Get a piece
let word = "JavaScript";
console.log(word.slice(0, 4));   // "Java"
console.log(word.slice(4));      // "Script"`,
          },
          {
            label: 'Searching and replacing',
            code: `let sentence = "I love cats. Cats are cute!";

// Find position
console.log(sentence.indexOf("cats"));  // 7
console.log(sentence.indexOf("dogs"));  // -1 (not found)

// Check if includes
console.log(sentence.includes("love"));  // true
console.log(sentence.includes("hate"));  // false

// Replace
let newSentence = sentence.replace("cats", "dogs");
console.log(newSentence);
// "I love dogs. Cats are cute!"

// Replace all
let newSentence = sentence.replaceAll("cats", "dogs");
// "I love dogs. dogs are cute!"`,
          },
          {
            label: 'Split and join',
            code: `// Split string into array
let sentence = "apple,banana,orange";
let fruits = sentence.split(",");
console.log(fruits);  // ["apple", "banana", "orange"]

// Split into letters
let word = "hello";
let letters = word.split("");
console.log(letters);  // ["h", "e", "l", "l", "o"]

// Split by spaces
let text = "I love JavaScript";
let words = text.split(" ");
console.log(words);  // ["I", "love", "JavaScript"]`,
          },
        ],
        tryIt: 'Take your name and use .toUpperCase() then .split("") to make an array of uppercase letters!',
      },
    ],
  },

  // MODULE 8: Arrays
  {
    icon: '📚',
    title: 'MODULE 8: Arrays & Array Methods',
    description: 'Lists of items - super powerful!',
    funFact: 'Arrays can hold anything! Numbers, strings, other arrays, even functions! They\'re like magic boxes that can hold different types of things!',
    topics: [
      {
        emoji: '📋',
        title: 'Array Basics',
        subtitle: 'Creating and using lists',
        description: 'Arrays are lists! Like a shopping list or a list of your friends. Each item has a position (index) starting from 0. Arrays are one of the most useful things in programming!',
        keyPoints: [
          'Arrays store multiple values in one variable',
          'Index starts at 0 (first item is [0])',
          'Use [ ] brackets to create arrays',
          'Can hold different types of data',
          '.length tells you how many items',
        ],
        examples: [
          {
            label: 'Creating arrays',
            code: `// Array of numbers
let scores = [95, 87, 92, 100];

// Array of strings
let fruits = ["apple", "banana", "orange"];

// Mixed types (but usually avoid this)
let mixed = [42, "hello", true, null];

// Empty array
let empty = [];

// Access items by index (starts at 0!)
console.log(fruits[0]);  // "apple"
console.log(fruits[1]);  // "banana"
console.log(fruits[2]);  // "orange"`,
          },
          {
            label: 'Modifying arrays',
            code: `let colors = ["red", "blue", "green"];

// Change an item
colors[1] = "yellow";
console.log(colors);  // ["red", "yellow", "green"]

// Add to end
colors.push("purple");
console.log(colors);  // ["red", "yellow", "green", "purple"]

// Get array length
console.log(colors.length);  // 4

// Last item
let lastColor = colors[colors.length - 1];
console.log(lastColor);  // "purple"`,
          },
        ],
        tryIt: 'Create an array of your 5 favorite things and print the first and last item!',
      },
      {
        emoji: '🛠️',
        title: 'Basic Array Methods',
        subtitle: 'Adding, removing, and changing items',
        description: 'Array methods let you add, remove, and rearrange items! These are like special powers for your arrays!',
        keyPoints: [
          'push() adds to end',
          'pop() removes from end',
          'unshift() adds to beginning',
          'shift() removes from beginning',
          'splice() can add/remove anywhere',
        ],
        examples: [
          {
            label: 'Push and pop',
            code: `let stack = [1, 2, 3];

// Add to end
stack.push(4);
console.log(stack);  // [1, 2, 3, 4]

stack.push(5, 6);
console.log(stack);  // [1, 2, 3, 4, 5, 6]

// Remove from end
let removed = stack.pop();
console.log(removed);  // 6
console.log(stack);    // [1, 2, 3, 4, 5]`,
          },
          {
            label: 'Shift and unshift',
            code: `let queue = ["second", "third"];

// Add to beginning
queue.unshift("first");
console.log(queue);  // ["first", "second", "third"]

// Remove from beginning
let removed = queue.shift();
console.log(removed);  // "first"
console.log(queue);    // ["second", "third"]`,
          },
          {
            label: 'Splice - the super method!',
            code: `let arr = ["a", "b", "c", "d", "e"];

// Remove 2 items starting at index 1
arr.splice(1, 2);
console.log(arr);  // ["a", "d", "e"]

// Insert items at index 1
arr = ["a", "b", "c"];
arr.splice(1, 0, "X", "Y");
console.log(arr);  // ["a", "X", "Y", "b", "c"]

// Replace items
arr = ["a", "b", "c"];
arr.splice(1, 1, "Z");
console.log(arr);  // ["a", "Z", "c"]`,
          },
        ],
        tryIt: 'Create an array and practice adding items to the beginning and end!',
      },
      {
        emoji: '✨',
        title: 'Advanced Array Methods',
        subtitle: 'Map, filter, reduce - the power trio!',
        description: 'These are the SUPER POWERFUL array methods! They let you transform, filter, and process arrays in amazing ways. Every JavaScript developer uses these ALL THE TIME!',
        keyPoints: [
          'map() transforms each item',
          'filter() keeps only items that pass a test',
          'reduce() combines all items into one value',
          'forEach() runs code for each item',
          'find() finds first item matching condition',
        ],
        examples: [
          {
            label: 'map - transform each item',
            code: `let numbers = [1, 2, 3, 4, 5];

// Double each number
let doubled = numbers.map(num => num * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

// Convert to strings
let strings = numbers.map(num => "Number: " + num);
console.log(strings);
// ["Number: 1", "Number: 2", ...]

// Real example - add emojis
let items = ["apple", "banana", "orange"];
let withEmojis = items.map(fruit => fruit + " 🍎");`,
          },
          {
            label: 'filter - keep only some items',
            code: `let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Keep only even numbers
let evens = numbers.filter(num => num % 2 === 0);
console.log(evens);  // [2, 4, 6, 8, 10]

// Keep only numbers > 5
let big = numbers.filter(num => num > 5);
console.log(big);  // [6, 7, 8, 9, 10]

// Real example - filter long words
let words = ["cat", "elephant", "dog", "butterfly"];
let longWords = words.filter(word => word.length > 5);
console.log(longWords);  // ["elephant", "butterfly"]`,
          },
          {
            label: 'reduce - combine into one value',
            code: `let numbers = [1, 2, 3, 4, 5];

// Sum all numbers
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);  // 15

// Multiply all numbers
let product = numbers.reduce((result, num) => result * num, 1);
console.log(product);  // 120

// Count letters
let words = ["hi", "hello", "hey"];
let totalLetters = words.reduce((count, word) => {
  return count + word.length;
}, 0);
console.log(totalLetters);  // 10`,
          },
          {
            label: 'Other useful methods',
            code: `let numbers = [10, 20, 30, 40, 50];

// forEach - do something with each item
numbers.forEach(num => console.log(num * 2));

// find - get first match
let found = numbers.find(num => num > 25);
console.log(found);  // 30

// some - check if ANY match
let hasLarge = numbers.some(num => num > 45);
console.log(hasLarge);  // true

// every - check if ALL match
let allPositive = numbers.every(num => num > 0);
console.log(allPositive);  // true

// includes - check if contains value
console.log(numbers.includes(30));  // true`,
          },
        ],
        tryIt: 'Try using map to double an array of numbers, then use filter to keep only numbers > 10!',
      },
    ],
  },

  // MODULE 9: Objects & OOP
  {
    icon: '🎨',
    title: 'MODULE 9: Objects & OOP',
    description: 'Organize data and create your own types!',
    funFact: 'Objects are like real-life things! A car object can have properties (color, speed) and methods (drive, stop) just like a real car!',
    topics: [
      {
        emoji: '📦',
        title: 'Object Basics',
        subtitle: 'Storing related data together',
        description: 'Objects let you group related data together! Instead of having separate variables for name, age, and color, you can put them all in one object. Like keeping all your info in one backpack!',
        keyPoints: [
          'Objects store key-value pairs',
          'Use { } to create objects',
          'Access with dot notation (obj.name) or brackets (obj["name"])',
          'Can store any type of data',
          'Can have methods (functions inside objects)',
        ],
        examples: [
          {
            label: 'Creating objects',
            code: `// Create an object
let player = {
  name: "SuperKid",
  level: 5,
  health: 100,
  inventory: ["sword", "shield", "potion"]
};

// Access properties
console.log(player.name);   // "SuperKid"
console.log(player.level);  // 5

// Change properties
player.health = 90;
player.level = 6;

// Add new properties
player.score = 1000;`,
          },
          {
            label: 'Objects with methods',
            code: `let pet = {
  name: "Fluffy",
  type: "cat",
  age: 3,
  
  // Methods are functions inside objects
  speak: function() {
    console.log("Meow! 🐱");
  },
  
  // Shorter syntax
  celebrate() {
    console.log(this.name + " is happy! 🎉");
  }
};

pet.speak();      // "Meow! 🐱"
pet.celebrate();  // "Fluffy is happy! 🎉"`,
          },
          {
            label: 'Nested objects',
            code: `let student = {
  name: "Emma",
  age: 10,
  address: {
    street: "123 Main St",
    city: "Cooltown",
    zipCode: "12345"
  },
  grades: {
    math: 95,
    science: 88,
    english: 92
  }
};

// Access nested properties
console.log(student.address.city);  // "Cooltown"
console.log(student.grades.math);   // 95`,
          },
        ],
        tryIt: 'Create an object about yourself with name, age, favorites (as nested object), and a method!',
      },
      {
        emoji: '🔑',
        title: 'Object Methods',
        subtitle: 'Working with object data',
        description: 'JavaScript has built-in methods to work with objects! You can get all keys, all values, copy objects, and more!',
        keyPoints: [
          'Object.keys() gets array of keys',
          'Object.values() gets array of values',
          'Object.entries() gets array of [key, value] pairs',
          'Object.assign() copies/merges objects',
        ],
        examples: [
          {
            label: 'Object methods',
            code: `let scores = {
  math: 95,
  science: 88,
  english: 92
};

// Get all keys
let subjects = Object.keys(scores);
console.log(subjects);  // ["math", "science", "english"]

// Get all values
let grades = Object.values(scores);
console.log(grades);  // [95, 88, 92]

// Get key-value pairs
let entries = Object.entries(scores);
console.log(entries);
// [["math", 95], ["science", 88], ["english", 92]]

// Loop through object
for (let [subject, grade] of Object.entries(scores)) {
  console.log(\`\${subject}: \${grade}\`);
}`,
          },
          {
            label: 'Copying and merging',
            code: `let person = { name: "Alex", age: 10 };

// Copy object
let copy = Object.assign({}, person);
copy.age = 11;
console.log(person.age);  // 10 (original unchanged)
console.log(copy.age);    // 11

// Merge objects
let details = { city: "NYC", hobby: "coding" };
let combined = Object.assign({}, person, details);
console.log(combined);
// { name: "Alex", age: 10, city: "NYC", hobby: "coding" }

// Modern way - spread operator
let merged = { ...person, ...details };`,
          },
        ],
        tryIt: 'Create an object and use Object.keys() and Object.values() to see what you get!',
      },
      {
        emoji: '🏗️',
        title: 'Classes and OOP',
        subtitle: 'Creating blueprints for objects',
        description: 'Classes are like blueprints or cookie cutters! You create one class, then make many objects from it. This is called Object-Oriented Programming (OOP)!',
        keyPoints: [
          'Classes are templates for creating objects',
          'constructor sets up initial values',
          'this refers to the current object',
          'Can create many objects from one class',
          'Inheritance lets classes share code',
        ],
        examples: [
          {
            label: 'Creating a class',
            code: `// Define a class
class Pet {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    this.happiness = 100;
  }
  
  speak() {
    console.log(\`\${this.name} says hello!\`);
  }
  
  play() {
    this.happiness += 10;
    console.log(\`\${this.name} is playing! 🎮\`);
  }
}

// Create objects from class
let cat = new Pet("Fluffy", "cat");
let dog = new Pet("Buddy", "dog");

cat.speak();  // "Fluffy says hello!"
dog.play();   // "Buddy is playing! 🎮"`,
          },
          {
            label: 'Inheritance',
            code: `// Parent class
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  eat() {
    console.log(\`\${this.name} is eating\`);
  }
}

// Child class inherits from Animal
class Dog extends Animal {
  constructor(name, breed) {
    super(name);  // Call parent constructor
    this.breed = breed;
  }
  
  bark() {
    console.log(\`\${this.name} says Woof! 🐕\`);
  }
}

let myDog = new Dog("Max", "Labrador");
myDog.eat();   // Inherited from Animal
myDog.bark();  // Own method`,
          },
        ],
        tryIt: 'Create a Character class with health and attack properties, and methods for takeDamage() and heal()!',
      },
    ],
  },

  // MODULE 10: Scope & Closures
  {
    icon: '🔐',
    title: 'MODULE 10: Scope & Closures',
    description: 'Where variables live and how they remember things!',
    funFact: 'Closures are like a backpack - functions can carry around variables from where they were created, even after leaving that place!',
    topics: [
      {
        emoji: '🌍',
        title: 'Scope',
        subtitle: 'Where variables can be used',
        description: 'Scope is like the "area" where a variable exists. Some variables are available everywhere (global), some only in functions (function scope), some only in { } blocks (block scope)!',
        keyPoints: [
          'Global scope - available everywhere',
          'Function scope - only inside that function',
          'Block scope - only inside { } with let/const',
          'var is function-scoped, let/const are block-scoped',
        ],
        examples: [
          {
            label: 'Different scopes',
            code: `// Global scope - available everywhere
let globalVar = "I'm global!";

function test() {
  // Function scope
  let functionVar = "I'm in the function";
  
  console.log(globalVar);     // ✅ Works!
  console.log(functionVar);   // ✅ Works!
}

console.log(globalVar);     // ✅ Works!
console.log(functionVar);   // ❌ Error! Not in scope

// Block scope
if (true) {
  let blockVar = "I'm in a block";
  console.log(blockVar);  // ✅ Works!
}
console.log(blockVar);  // ❌ Error!`,
          },
          {
            label: 'let vs var',
            code: `// var is function-scoped
function testVar() {
  if (true) {
    var x = 10;
  }
  console.log(x);  // ✅ 10 (var ignores blocks!)
}

// let is block-scoped
function testLet() {
  if (true) {
    let y = 10;
  }
  console.log(y);  // ❌ Error!
}

// This is why we use let/const!`,
          },
        ],
        tryIt: 'Try creating variables in different scopes and see where you can access them!',
      },
      {
        emoji: '🎒',
        title: 'Closures',
        subtitle: 'Functions that remember their surroundings',
        description: 'A closure is when a function remembers variables from where it was created, even after that place is gone! It\'s like the function has a backpack with those variables!',
        keyPoints: [
          'Closures let functions access outer variables',
          'Inner function "closes over" outer variables',
          'Variables stay alive as long as closure exists',
          'Super useful for privacy and callbacks',
        ],
        examples: [
          {
            label: 'Basic closure',
            code: `function createCounter() {
  let count = 0;  // Private variable
  
  return function() {
    count++;
    return count;
  };
}

let counter = createCounter();
console.log(counter());  // 1
console.log(counter());  // 2
console.log(counter());  // 3

// count is trapped inside! Can't access directly
console.log(count);  // ❌ Error!`,
          },
          {
            label: 'Practical closure example',
            code: `function createPlayer(name) {
  let score = 0;  // Private!
  
  return {
    getName: function() {
      return name;
    },
    getScore: function() {
      return score;
    },
    addPoints: function(points) {
      score += points;
      console.log(\`\${name} now has \${score} points!\`);
    }
  };
}

let player1 = createPlayer("Emma");
player1.addPoints(10);  // "Emma now has 10 points!"
player1.addPoints(5);   // "Emma now has 15 points!"
console.log(player1.getScore());  // 15

// Can't cheat and change score directly!`,
          },
        ],
        tryIt: 'Closures are like secret hiding places for variables! They\'re used in many real apps!',
      },
    ],
  },

  // MODULE 11: DOM
  {
    icon: '🌐',
    title: 'MODULE 11: DOM Manipulation',
    description: 'Control websites with JavaScript!',
    funFact: 'DOM stands for Document Object Model - it\'s how JavaScript sees and controls web pages! Every HTML element becomes a JavaScript object you can change!',
    topics: [
      {
        emoji: '🎯',
        title: 'Selecting Elements',
        subtitle: 'Finding HTML elements to control',
        description: 'Before you can change something on a webpage, you need to find it! JavaScript has several ways to select HTML elements.',
        keyPoints: [
          'getElementById() - find by ID',
          'querySelector() - find using CSS selector (MOST USEFUL!)',
          'querySelectorAll() - find all matching elements',
          'Returns null if element not found',
        ],
        examples: [
          {
            label: 'Selecting elements',
            code: `// By ID
let title = document.getElementById("main-title");

// By CSS selector (class)
let button = document.querySelector(".my-button");

// By tag name
let firstParagraph = document.querySelector("p");

// Get all matching elements
let allButtons = document.querySelectorAll("button");
let allDivs = document.querySelectorAll("div");

// Advanced selectors
let specialBtn = document.querySelector("#container .special-btn");`,
          },
        ],
        tryIt: 'Open your browser console and try: document.querySelector("body") to select the page body!',
      },
      {
        emoji: '✨',
        title: 'Changing Content & Style',
        subtitle: 'Modify what\'s on the page',
        description: 'Once you select an element, you can change its text, HTML, and styles! This is how you make pages interactive!',
        keyPoints: [
          'innerHTML - change HTML content',
          'textContent - change text only (safer)',
          'style - change CSS styles',
          'classList - add/remove CSS classes',
        ],
        examples: [
          {
            label: 'Changing content',
            code: `// Change text
let title = document.querySelector("h1");
title.textContent = "New Title!";

// Change HTML
let container = document.querySelector("#content");
container.innerHTML = "<p>Hello <strong>World</strong>!</p>";

// Change styles
let box = document.querySelector(".box");
box.style.backgroundColor = "blue";
box.style.color = "white";
box.style.padding = "20px";

// Add/remove classes
box.classList.add("highlight");
box.classList.remove("hidden");
box.classList.toggle("active");  // On/off switch`,
          },
          {
            label: 'Creating new elements',
            code: `// Create element
let newDiv = document.createElement("div");
newDiv.textContent = "I'm new!";
newDiv.className = "cool-div";

// Add to page
document.body.appendChild(newDiv);

// Create a button
let btn = document.createElement("button");
btn.textContent = "Click me!";
btn.onclick = () => alert("Hi!");
document.body.appendChild(btn);`,
          },
        ],
        tryIt: 'Try changing the background color of your page: document.body.style.backgroundColor = "lightblue"',
      },
    ],
  },

  // MODULE 12: Events
  {
    icon: '🎮',
    title: 'MODULE 12: Events & Interactions',
    description: 'Make things happen when users interact!',
    funFact: 'Every time you click, type, or move your mouse on a website, JavaScript can detect it and respond! That\'s what makes websites interactive!',
    topics: [
      {
        emoji: '🖱️',
        title: 'Event Handling',
        subtitle: 'Responding to user actions',
        description: 'Events are things that happen on a webpage - clicks, key presses, mouse movements! You can listen for events and run code when they happen!',
        keyPoints: [
          'addEventListener() listens for events',
          'Common events: click, mouseover, keydown',
          'Event object has info about what happened',
          'Can remove listeners with removeEventListener()',
        ],
        examples: [
          {
            label: 'Click events',
            code: `// Get button
let btn = document.querySelector("#myButton");

// Add click listener
btn.addEventListener("click", function() {
  alert("Button clicked! 🎉");
});

// With arrow function
btn.addEventListener("click", () => {
  console.log("Clicked!");
});

// With event object
btn.addEventListener("click", (event) => {
  console.log("Clicked at:", event.clientX, event.clientY);
});`,
          },
          {
            label: 'Different event types',
            code: `let input = document.querySelector("#myInput");
let box = document.querySelector(".box");

// Mouse events
box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "yellow";
});

box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "white";
});

// Keyboard events
input.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key);
});

// Form events
let form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();  // Stop form from submitting
  console.log("Form submitted!");
});`,
          },
        ],
        tryIt: 'Add a click event to any button on a webpage using the browser console!',
      },
      {
        emoji: '🎪',
        title: 'Event Bubbling',
        subtitle: 'How events travel through the page',
        description: 'When you click an element, the event bubbles up through its parents! Like dropping a stone in water - ripples spread outward. You can stop this with stopPropagation()!',
        keyPoints: [
          'Events bubble up from child to parent',
          'event.stopPropagation() stops bubbling',
          'event.preventDefault() stops default action',
          'event.target is what was clicked',
        ],
        examples: [
          {
            label: 'Event bubbling example',
            code: `// HTML: <div id="parent"><button id="child">Click</button></div>

let parent = document.querySelector("#parent");
let child = document.querySelector("#child");

parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", (e) => {
  console.log("Child clicked");
  // e.stopPropagation(); // Uncomment to stop bubble
});

// Clicking child triggers both events!
// Child clicked
// Parent clicked`,
          },
        ],
        tryIt: 'Event bubbling is important for understanding how clicks travel through nested elements!',
      },
    ],
  },

  // MODULE 13: Async JavaScript
  {
    icon: '⏰',
    title: 'MODULE 13: Async JavaScript',
    description: 'Waiting and doing things later!',
    funFact: 'JavaScript can do things "in the background" while continuing to run other code! This is called asynchronous programming!',
    topics: [
      {
        emoji: '⏲️',
        title: 'setTimeout & setInterval',
        subtitle: 'Delayed and repeated actions',
        description: 'These functions let you run code after a delay or repeatedly! Perfect for animations, timers, and automatic updates!',
        keyPoints: [
          'setTimeout() runs code once after delay',
          'setInterval() runs code repeatedly',
          'Time is in milliseconds (1000 = 1 second)',
          'clearTimeout() and clearInterval() stop them',
        ],
        examples: [
          {
            label: 'Delayed actions',
            code: `// Run after 2 seconds
setTimeout(() => {
  console.log("2 seconds passed! ⏰");
}, 2000);

// Multiple delays
setTimeout(() => console.log("First!"), 1000);
setTimeout(() => console.log("Second!"), 2000);
setTimeout(() => console.log("Third!"), 3000);

// Save timeout to cancel it
let timeout = setTimeout(() => {
  console.log("This won't run!");
}, 5000);
clearTimeout(timeout);  // Canceled!`,
          },
          {
            label: 'Repeated actions',
            code: `// Run every second
let count = 0;
let interval = setInterval(() => {
  count++;
  console.log("Count:", count);
  
  if (count === 5) {
    clearInterval(interval);  // Stop after 5
    console.log("Done!");
  }
}, 1000);

// Countdown timer
let seconds = 10;
let countdown = setInterval(() => {
  console.log(seconds + "...");
  seconds--;
  
  if (seconds < 0) {
    clearInterval(countdown);
    console.log("Blast off! 🚀");
  }
}, 1000);`,
          },
        ],
        tryIt: 'Create a countdown from 5 to 0 using setInterval!',
      },
      {
        emoji: '🎁',
        title: 'Promises',
        subtitle: 'Handling async operations',
        description: 'Promises are like a "I promise to give you something later!" They\'re used for things that take time, like loading data. They can succeed (resolve) or fail (reject)!',
        keyPoints: [
          'Promises represent future values',
          '.then() runs when promise succeeds',
          '.catch() runs when promise fails',
          '.finally() always runs at the end',
        ],
        examples: [
          {
            label: 'Basic promise',
            code: `// Create a promise
let myPromise = new Promise((resolve, reject) => {
  let success = true;
  
  setTimeout(() => {
    if (success) {
      resolve("Yay! It worked! 🎉");
    } else {
      reject("Oops! Something went wrong! ❌");
    }
  }, 2000);
});

// Use the promise
myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("All done!");
  });`,
          },
          {
            label: 'Chaining promises',
            code: `// Promises can be chained!
fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => {
    console.log("Got data:", data);
    return data.userId;
  })
  .then(userId => {
    console.log("User ID:", userId);
  })
  .catch(error => {
    console.log("Error:", error);
  });`,
          },
        ],
        tryIt: 'Promises are super important for loading data from the internet!',
      },
      {
        emoji: '⚡',
        title: 'Async/Await',
        subtitle: 'Cleaner way to handle promises',
        description: 'Async/await makes promises easier to read! Instead of .then() chains, you can write code that looks normal but still waits for things!',
        keyPoints: [
          'async functions return promises',
          'await pauses until promise resolves',
          'Makes async code look synchronous',
          'Use try/catch for errors',
        ],
        examples: [
          {
            label: 'Async/await syntax',
            code: `// Old way with promises
function getData() {
  fetch("https://api.example.com/data")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));
}

// New way with async/await
async function getData() {
  try {
    let response = await fetch("https://api.example.com/data");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}`,
          },
          {
            label: 'Practical example',
            code: `// Simulate loading user data
async function loadUser(userId) {
  try {
    console.log("Loading user...");
    
    // Wait for user data
    let response = await fetch(\`/api/users/\${userId}\`);
    let user = await response.json();
    
    console.log("User:", user.name);
    
    // Wait for user's posts
    let postsResponse = await fetch(\`/api/posts/\${userId}\`);
    let posts = await postsResponse.json();
    
    console.log("Posts:", posts.length);
    
    return { user, posts };
  } catch (error) {
    console.log("Failed to load user:", error);
  }
}

loadUser(123);`,
          },
        ],
        tryIt: 'Async/await is the modern way to handle async code - much easier to read!',
      },
    ],
  },

  // MODULE 14: APIs & JSON
  {
    icon: '🌐',
    title: 'MODULE 14: JSON & APIs',
    description: 'Getting data from the internet!',
    funFact: 'JSON is how computers talk to each other over the internet! It looks like JavaScript objects but it\'s actually text!',
    topics: [
      {
        emoji: '📋',
        title: 'JSON',
        subtitle: 'JavaScript Object Notation',
        description: 'JSON is a way to store and send data as text. It looks just like JavaScript objects! You can convert objects to JSON and JSON to objects.',
        keyPoints: [
          'JSON is text that looks like objects',
          'JSON.stringify() converts object to text',
          'JSON.parse() converts text to object',
          'Used everywhere for sending data',
        ],
        examples: [
          {
            label: 'Working with JSON',
            code: `// JavaScript object
let player = {
  name: "Emma",
  level: 10,
  items: ["sword", "shield"]
};

// Convert to JSON (text)
let jsonString = JSON.stringify(player);
console.log(jsonString);
// '{"name":"Emma","level":10,"items":["sword","shield"]}'

// Convert JSON back to object
let jsonText = '{"name":"Alex","score":100}';
let playerData = JSON.parse(jsonText);
console.log(playerData.name);  // "Alex"
console.log(playerData.score); // 100`,
          },
          {
            label: 'Pretty JSON',
            code: `let data = {
  name: "Sarah",
  age: 10,
  hobbies: ["coding", "gaming", "reading"]
};

// Pretty print with indentation
let pretty = JSON.stringify(data, null, 2);
console.log(pretty);
/*
{
  "name": "Sarah",
  "age": 10,
  "hobbies": [
    "coding",
    "gaming",
    "reading"
  ]
}
*/`,
          },
        ],
        tryIt: 'Try converting your own object to JSON and back!',
      },
      {
        emoji: '🚀',
        title: 'Fetch API',
        subtitle: 'Getting data from the internet',
        description: 'The Fetch API lets you get data from websites and APIs! You can load information, images, and more without refreshing the page!',
        keyPoints: [
          'fetch() gets data from URLs',
          'Returns a promise',
          'Use .json() to parse JSON response',
          'Can GET data, POST data, etc.',
        ],
        examples: [
          {
            label: 'Basic fetch',
            code: `// Get data from an API
async function getPokemon() {
  try {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
    let data = await response.json();
    
    console.log("Name:", data.name);
    console.log("Height:", data.height);
    console.log("Abilities:", data.abilities);
  } catch (error) {
    console.log("Error:", error);
  }
}

getPokemon();`,
          },
          {
            label: 'Posting data',
            code: `// Send data to server
async function createPost(title, content) {
  try {
    let response = await fetch("https://api.example.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        content: content
      })
    });
    
    let result = await response.json();
    console.log("Created:", result);
  } catch (error) {
    console.log("Error:", error);
  }
}`,
          },
        ],
        tryIt: 'Try fetching data from a free API like JSONPlaceholder or PokeAPI!',
      },
    ],
  },

  // MODULE 15: ES6+ Features
  {
    icon: '✨',
    title: 'MODULE 15: Modern JavaScript',
    description: 'Cool new features that make coding easier!',
    funFact: 'Modern JavaScript has shortcuts that can turn 5 lines of code into 1 line! It\'s like having superpowers!',
    topics: [
      {
        emoji: '🎁',
        title: 'Destructuring',
        subtitle: 'Unpacking values easily',
        description: 'Destructuring lets you extract values from arrays and objects quickly! It\'s like unpacking a box in one move!',
        keyPoints: [
          'Array destructuring unpacks arrays',
          'Object destructuring unpacks objects',
          'Can set default values',
          'Makes code shorter and cleaner',
        ],
        examples: [
          {
            label: 'Array destructuring',
            code: `// Old way
let colors = ["red", "green", "blue"];
let first = colors[0];
let second = colors[1];

// New way!
let [first, second, third] = colors;
console.log(first);   // "red"
console.log(second);  // "green"

// Skip items
let [first, , third] = colors;  // Skip second

// With default values
let [a, b, c, d = "yellow"] = colors;
console.log(d);  // "yellow"`,
          },
          {
            label: 'Object destructuring',
            code: `// Old way
let player = { name: "Emma", level: 10, health: 100 };
let name = player.name;
let level = player.level;

// New way!
let { name, level, health } = player;
console.log(name);   // "Emma"
console.log(level);  // 10

// Rename variables
let { name: playerName, level: playerLevel } = player;

// Default values
let { name, score = 0 } = player;
console.log(score);  // 0`,
          },
        ],
        tryIt: 'Destructuring makes your code super clean! Use it whenever you can!',
      },
      {
        emoji: '🌟',
        title: 'Spread & Rest Operators',
        subtitle: 'The magical ... operator',
        description: 'The ... operator can spread arrays/objects apart OR gather items together! It\'s called spread when expanding, and rest when collecting!',
        keyPoints: [
          'Spread (...) expands arrays/objects',
          'Rest (...) collects into array',
          'Super useful for copying and merging',
          'Same syntax, different uses!',
        ],
        examples: [
          {
            label: 'Spread operator',
            code: `// Spread arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// Copy array
let original = [1, 2, 3];
let copy = [...original];

// Spread in function calls
let numbers = [5, 10, 15];
console.log(Math.max(...numbers));  // 15

// Spread objects
let person = { name: "Alex", age: 10 };
let details = { ...person, city: "NYC" };
console.log(details);
// { name: "Alex", age: 10, city: "NYC" }`,
          },
          {
            label: 'Rest operator',
            code: `// Rest in function parameters
function addAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(addAll(1, 2, 3, 4));  // 10

// Rest in destructuring
let [first, ...rest] = [1, 2, 3, 4, 5];
console.log(first);  // 1
console.log(rest);   // [2, 3, 4, 5]

// Object rest
let { name, ...otherInfo } = {
  name: "Emma",
  age: 10,
  city: "NYC"
};
console.log(otherInfo);  // { age: 10, city: "NYC" }`,
          },
        ],
        tryIt: 'The ... operator is super powerful! Practice using it for copying and merging!',
      },
      {
        emoji: '🔗',
        title: 'Optional Chaining & Nullish Coalescing',
        subtitle: 'Safe navigation through objects',
        description: 'These operators help you safely access nested properties and provide default values! They prevent errors when something is undefined or null!',
        keyPoints: [
          '?. (optional chaining) safely accesses properties',
          '?? (nullish coalescing) provides defaults',
          'Prevents "Cannot read property of undefined" errors',
          'Makes code safer and cleaner',
        ],
        examples: [
          {
            label: 'Optional chaining',
            code: `let user = {
  name: "Emma",
  address: {
    city: "NYC"
  }
};

// Old way - might error
// console.log(user.location.city);  // ERROR!

// New way - safe
console.log(user.location?.city);  // undefined (no error!)
console.log(user.address?.city);   // "NYC"

// Works with arrays and functions
let users = null;
console.log(users?.[0]);  // undefined
console.log(users?.length);  // undefined

let obj = { doSomething: null };
obj.doSomething?.();  // Safe - won't error`,
          },
          {
            label: 'Nullish coalescing',
            code: `// ?? provides default for null/undefined only
let value1 = null ?? "default";
console.log(value1);  // "default"

let value2 = 0 ?? "default";
console.log(value2);  // 0 (not "default"!)

// Difference from ||
console.log(0 || "default");   // "default"
console.log(0 ?? "default");   // 0

console.log("" || "default");  // "default"
console.log("" ?? "default");  // ""

// Great for config values
let config = {
  timeout: 0
};
let timeout = config.timeout ?? 5000;
console.log(timeout);  // 0 (correct!)`,
          },
        ],
        tryIt: 'These operators make your code much safer! Use them when accessing nested properties!',
      },
    ],
  },

  // MODULE 16: Best Practices
  {
    icon: '⭐',
    title: 'MODULE 16: Best Practices',
    description: 'Write better, cleaner code!',
    funFact: 'Good code is like a good story - easy to read and understand! Other programmers (and future you) will thank you!',
    topics: [
      {
        emoji: '🎯',
        title: 'Coding Best Practices',
        subtitle: 'Writing clean, professional code',
        description: 'Following best practices makes your code easier to read, debug, and maintain! It\'s like keeping your room organized - it helps you find things faster!',
        keyPoints: [
          'Use meaningful variable names',
          'Keep functions small and focused',
          'Add comments for complex code',
          'Use const by default, let when needed',
          'Avoid global variables',
          'Use === instead of ==',
        ],
        examples: [
          {
            label: 'Good naming',
            code: `// ❌ Bad
let x = 10;
let d = new Date();
function f(a, b) { return a + b; }

// ✅ Good
let playerScore = 10;
let currentDate = new Date();
function calculateTotal(price, tax) {
  return price + tax;
}`,
          },
          {
            label: 'Clean functions',
            code: `// ❌ Bad - does too much
function handleUser(user) {
  validateUser(user);
  saveUser(user);
  sendEmail(user);
  updateUI(user);
  logActivity(user);
}

// ✅ Good - small and focused
function processNewUser(user) {
  if (!isValidUser(user)) return false;
  
  saveUserToDatabase(user);
  sendWelcomeEmail(user);
  updateUserInterface(user);
  
  return true;
}`,
          },
          {
            label: 'Helpful comments',
            code: `// ❌ Bad comments
let x = x + 1;  // Add 1 to x

// ✅ Good comments
// Calculate user's age in days for the birthday reminder system
let ageInDays = (currentDate - birthDate) / (1000 * 60 * 60 * 24);

// ✅ Comment complex logic
// Use binary search for better performance on large sorted arrays
function findItem(arr, target) {
  // ... complex code ...
}`,
          },
        ],
        tryIt: 'Always think: "Will I understand this code in 6 months?" If not, make it clearer!',
      },
      {
        emoji: '🛡️',
        title: 'Common Mistakes to Avoid',
        subtitle: 'Learn from common errors',
        description: 'Everyone makes mistakes! Here are the most common ones in JavaScript and how to avoid them!',
        keyPoints: [
          'Forgetting to use let/const (creates globals)',
          'Using == instead of ===',
          'Not handling async errors',
          'Mutating arrays/objects accidentally',
          'Not checking for null/undefined',
        ],
        examples: [
          {
            label: 'Common mistakes',
            code: `// ❌ Mistake 1: Forgetting let/const
function bad() {
  count = 10;  // Global variable!
}

// ✅ Fix
function good() {
  let count = 10;  // Local variable
}

// ❌ Mistake 2: Using ==
console.log(5 == "5");   // true (weird!)
console.log(0 == false); // true (weird!)

// ✅ Fix: Use ===
console.log(5 === "5");   // false (correct!)
console.log(0 === false); // false (correct!)

// ❌ Mistake 3: Not handling errors
async function loadData() {
  let data = await fetch("/api/data");  // Might fail!
}

// ✅ Fix
async function loadData() {
  try {
    let data = await fetch("/api/data");
  } catch (error) {
    console.error("Failed to load:", error);
  }
}`,
          },
        ],
        tryIt: 'Learning from mistakes makes you a better programmer! Don\'t be afraid to make them!',
      },
    ],
  },

  // MODULE 17: Interview Prep
  {
    icon: '💼',
    title: 'MODULE 17: Interview Questions',
    description: 'Common questions and concepts!',
    funFact: 'Understanding these concepts will make you a JavaScript expert! Practice them and you\'ll ace any interview!',
    topics: [
      {
        emoji: '🎓',
        title: 'Important Concepts',
        subtitle: 'Master these key ideas',
        description: 'These are the most important JavaScript concepts that every developer should understand deeply!',
        keyPoints: [
          'Hoisting - variable/function declarations move to top',
          'this - refers to context of function call',
          'Event loop - how async code works',
          'Closures - functions remember their scope',
          '== vs === - loose vs strict equality',
        ],
        examples: [
          {
            label: 'Hoisting',
            code: `// Variables are hoisted but not initialized
console.log(x);  // undefined (not error!)
var x = 5;

// Same as:
var x;
console.log(x);
x = 5;

// let/const are hoisted but in "temporal dead zone"
console.log(y);  // ERROR!
let y = 10;

// Functions are fully hoisted
sayHi();  // Works!
function sayHi() {
  console.log("Hi!");
}`,
          },
          {
            label: 'this keyword',
            code: `// this in regular function
function regularFunction() {
  console.log(this);  // window/global object
}

// this in object method
let obj = {
  name: "Emma",
  greet: function() {
    console.log(this.name);  // "Emma"
  }
};

// this in arrow function (lexical this)
let obj2 = {
  name: "Alex",
  greet: () => {
    console.log(this.name);  // undefined
  }
};`,
          },
          {
            label: '== vs ===',
            code: `// == does type conversion
console.log(5 == "5");      // true
console.log(0 == false);    // true
console.log(null == undefined);  // true

// === checks type AND value
console.log(5 === "5");     // false
console.log(0 === false);   // false
console.log(null === undefined);  // false

// Always use === for safety!`,
          },
        ],
        tryIt: 'These concepts are asked in almost every JavaScript interview! Practice explaining them!',
      },
    ],
  },
];
