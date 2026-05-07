// ## `parseFloat` কী?

// **`parseFloat`** হলো JavaScript-এর একটি built-in function যেটা একটা **string (লেখা) কে number-এ রূপান্তর করে।**

// ---

// ### সহজ উদাহরণ:

// ```javascript
// parseFloat("3.14")   // → 3.14  (string থেকে number হলো)
// parseFloat("10.5")   // → 10.5
// parseFloat("100")    // → 100
// parseFloat("abc")    // → NaN  (number না হলে NaN দেয়)
// ```

// ---

// ### বাস্তব জীবনের উদাহরণ:

// ধরো তুমি user-এর কাছ থেকে input নিলে:

// ```javascript
// let input = "25.50"  // এটা string, number না!

// console.log(input + 10)          // → "25.5010"  ❌ (যোগ হয়নি, জুড়ে গেছে)
// console.log(parseFloat(input) + 10)  // → 35.5   ✅ (সঠিক যোগ হয়েছে)
// ```

// ---

// ### `typeof parseFloat` মানে কী?

// `typeof` দিয়ে জানা যায় কোনো কিছুর **data type** কী।

// ```javascript
// typeof parseFloat("3.14")  // → "number"
// typeof "3.14"              // → "string"
// typeof 3.14                // → "number"
// ```

// মানে `typeof parseFloat(...)` বললে সে বলে দেয় — *"parseFloat করার পর এটা এখন number type।"*

// ---

// ### মনে রাখার সহজ উপায়:

// | বিষয় | মানে |
// |---|---|
// | `parseFloat` | String → Number-এ convert করো |
// | `typeof` | এটার type কী? জানাও |
// | `NaN` | "Not a Number" — convert করা গেলো না |

// ---

// **এক কথায়:** যখন কোনো সংখ্যা **লেখা আকারে** থাকে, তখন তাকে **আসল সংখ্যায়** রূপান্তর করতে `parseFloat` ব্যবহার করো! 🎯





let x= 57;
console.log(typeof parseInt(x));
