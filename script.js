/*
***********************
lesson 14: Fri 3/10/2025
***********************
*/ 


/*
+ Data types in js

(1) String:  is any character enclosed in a quotation mark, either single or double or back-tick. eg: 'hello', "world", `this is fun`

(2) Number: is any valid numerical character either integer(whole number) or decimal (with point value). eg: 20, 4.5, 90

(3) Array: is a collection of items/data stored inside a square bracket [], each item is comma seperated and the first item has index position of zero which is used to identify each item. Array can accomodate/accept any of the data type. eg: ["name", 45, [],  true]

(4) Object: is a key-value pair data/item, that stores data in a dictionary like formart where you have a word (key) and its meaning (value). each item is comma seperated and can also store any of the data type in js. Object is created using the curly bracket (or braces, or block) {} eg: 
{name: "uthman", gender: "male",  class: 100}

(5) Boolean: is a data type with just two values - true and false. this data type is mostly used for conditional statement.

(6) Null: is used for declaring/stating the presence of something without a value, basically creating an empty space

(7) undefined: is a value given as a result of something that do not exist or that the program can not parse.
*/

//+ Variable 
// a variable is just a container/box used for storing value(s) for future use. we can create a variable using the 'let' or 'const' keyword. when we create a variable using 'let', it allows us to change the content in the box later but with 'const' we can't do that, also 'let' allows us to create an empty box but 'const' do not.

//.. practice

// const box2 = "yellow ball"
// console.log(box2)

// let box1 = "green ball"
// box1 = "blue car"
// console.log(box1)

// example
let friends = ["sam", "john", "blessing", "sucess"]
//index posin    0      1        2          3
// console.log(friends[2]);


// example
let bio = {
    name: "uthman",
    gender: "male"
}
// console.log(bio.gender);


/*
***********************
lesson 15: MON 6/10/2025
***********************
*/

//+ working with string methods
let sentence = "This is my day at school" 


//.. methods with strings
// console.log(sentence.toUpperCase())     // this turns the strings to upper-case
// console.log(sentence.toLowerCase())     // this turns the strings to lower-case
// console.log(sentence.startsWith("day")) // this 'll return true if the string starts with day else false
// console.log(sentence.endsWith("my"))   // this 'll return true if the string ends with day else false
// console.log(sentence.replace("school", "office"))   // it replaces the first occurance of school to office
// console.log(sentence.indexOf("my"))   // returns the index position of the sub-string
// console.log(sentence.includes("my"))   // returns true if 'my' is present in the sentence variable


//+ working with Array 
let cart = ["apple", "shoe"]

//* how to add an item to the end of an arry
cart.push("shirt")
cart.push("tie")

//* how to remove an item from the end of an arry
cart.pop()

//* how to add an item to the start of an arry
cart.unshift("books")

//* how to remove an item from the start of an arry
cart.shift()

//* how to make a copy of an array
let cart_copy = cart.slice(0, 4) // start from index position of zero and end at 4 but not including 4

//* how to make add or remove at any given position
cart.splice()


let test = [ "a", "b", "c", "d", "e", "f"]
test.splice(6, 0, "g", "h")
// console.log(test);

//> Assignment in chat:

//! Correction
//.. sheet 1 (Array Exercises - Array question)
let people = [ "Greg", "Mary", "Devon", "James"]

// 2
people.shift()
// console.log(people);

// 3
people.pop()
// console.log(people);

// 4
people.unshift("Matt")
// console.log(people);

// 5
people.push("Uthman")
// console.log(people);

// 7
let copy_people = people.slice(2, 4)
// console.log(copy_people);

// 8
// console.log(people.indexOf("Mary"));

// 9
// console.log(people.indexOf("Foo"));

// 10
people = [ "Greg", "Mary", "Devon", "James"]
people.splice(2, 1, "Elizabeth", "Artie")

// console.log(people);

// 11
let withBob =  people.concat("bob")
// console.log(withBob);

//.. sheet 2 (Exercises - Array_1)
// 8i
let num1 = [2,3,4,5]
num1.splice(1, 1)
// console.log(num1);

// 8ii
let num2 = ["alpha", "gamma", "delta"]
num2.splice(1, 0, "beta")
// console.log(num2);

// 8iii
let num3 = [10, -10, -5, -3, 2, 1]
num3.splice(1, 3, 9, 8,  7,  6,  5,  4, 3)
// console.log(num3);

// splice(action_position, delete_count, new_items)

/*
***********************
lesson 16: TUE 7/10/2025
***********************
*/

//+ Working with Object 

let myBio = {
    name : "John Doe",
    age : 30,
    gender: "Male",
    married: false
}

//* how to print a single item in an object
// console.log(myBio.married)

//* how to add a new item to an object
myBio.professsion = "Software Dev"
// console.log(myBio);

//* how to remove an item in an object
delete myBio.age 
// console.log(myBio);

//* how to update an item in an object 
myBio.married = true
// console.log(myBio);

//> Assignment 
//! correction
let programming = {
    languages: ["Javascript", "Python", "Ruby"],
    isChallenging: true,
    isRewarding: true,
    difficulty: 8,
    jokes: "hhtp://www.stackoverflow.com",
}

// Q1
programming.languages.push("Go")
// console.log(programming);

// Q2
programming.difficulty = 7

// Q3
delete programming.jokes

// Q4
programming.isFun = true

// Q5
for(let index= 0; index < programming.languages.length; index += 1 ){
    // console.log(programming.languages[index]);
}

// Q6 - keys
for (keys in programming) {
    // console.log(keys)
}

// Q7 - values
for (keys in programming) {
    // console.log(programming[keys])
}

//+ Loop
//.. array

let animal = ["cat", "dog", "sheep", "hamster"]

// tells the total number of item in an array
// console.log(animal.length)

//! wrong method of printing all items in an array
// console.log(animal[0]);
// console.log(animal[1]);
// console.log(animal[2]);
// console.log(animal[3]);

//? the ideal way
for(let counter = 0; counter < animal.length; counter = counter + 1) {
    // console.log(counter);
    // console.log(animal[counter]);
}


/*
***********************
lesson 17: WED 8/10/2025
***********************
*/
//.. Conditional statement
// is a command written to make your program/application to perform an operation/action only if condition(s) are met. this allow your program to behave humanly. conditional statement is written  using the if...else block, where if the condition(s) are met the code snippet inside the if block is executed else the code snippet in the else block are executed. e.g:
/*
? 6 falsey values
    false
    empty string ''
    null
    undefined
    0
    NaN
*/
let active = true

// if (active == true ){
//     console.log("start coding!")
// }

// else {
//     console.log("take a nap!")
// }

// example 2:
let gender = "male"

// if (gender == "male"){
//     console.log("this is human");
//     // if (age > 18){
//     // }
// }
// else if(gender == "female") {
//     console.log("this is human");
// }
// else {
//     console.log("this is ROBOT");
// }

// operators in js

/*
    %       == modulo / remainder
    /       == division
    *       == multiplication
    **      == raise to the power of
    >=      == greater or equal-to
    <=      == less or equal-to
    !       == not
    ||      == or
    &&      == and
    

*/ 

//> Assignment:
//(1) loop through a range of number 1 - 20 and print fizz if the number is divisible by 3, print buzz if the number is divisible by 5, and finally print fizzbuzz if the number is both divisible by 3 and 5 

//(2) iterate through 1 - 20, print even if the number is divisible by 2.

//! correction 
//* Q1
// for(let num = 1; num <= 20; num++ ) {
//     if(num % 3 == 0 && num % 5 == 0){
//        console.log("fizzbuzz")
//    }
//     else if (num % 3 == 0) {
//         console.log("fizz")
//     }
//     else if (num % 5 == 0){
//         console.log("buzz")
//     }
//     else{
//         console.log(num)
//     }
// }

//* Q2
// for(count = 1; count <= 20; count++){
//     if(count % 2 == 0){
//         console.log("even")
//     }
//     else {
//         console.log(count);
//     }
// }

/*
***********************
lesson 18: THU 9/10/2025
***********************
*/
// inbuilt functions in js 

//.. asking user for information
// using prompt to collect information from the user by stating the question inside the parenthesis of the prompt function. note: all information gotten through the prompt function is always a string data type.

// let user_name = prompt("what is your name?")
// console.log(typeof Number(user_name));

//.. display information to the user
// alert("this is my message to you!")


//.. letting the user make decision 
// the confirm function returns true or false base on what the user selected from the options presented by the function

// let userChoice = confirm("Are you sure to proceed?") 
// if (userChoice){
//     window.location.assign("./../bootstrap/index.html")
// }
// else{
//     alert("that's fine...")
    
// }

//? addition

// let userH = Number(prompt("enter your height"))
// let userW  = Number(prompt("enter your weight"))

// if (isNaN(userH) || isNaN(userW)) {
//     alert("pls input a valid number")
// }
// else if (userW / (userH ** 2)){
//     alert("it worked")
// }


//.. Function
//  is a reuseable block of code written once and use to solve multiple similar problems, a function can can be created using the function keyword then a name, and then a parenthesis for external information, and a curly bracket {or block} to hold the code snippet together. a function can either return a response/result by using the return keyword or console log it or nothing. A function is first created and then invoked/called to action.

function sayHello(){
    // console.log("Hello!")
    // "ahddi"
    console.log("action before")
    // return "hello"
    // console.log('other action below')
}

// invoke the function
// console.log(sayHello())

// let caller = sayHello()
// console.log(caller);
// sayHello()

//  declarative, expression (and/or anonymouse) method

/*
***********************
lesson 19: FRI 10/10/2025
***********************
*/
/*
* function expression 
this type of function is saved to a variable and the name of that variable becomes the name for the function
*/
const greet = function(){
    console.log("Hi User!");
}

// greet()


//* anonymouse or (fat) arrow function 
// it's a function without a name. basically used as an arguement to another function called higher order function (hof)

// function(){}     ...or
// () => {}
    
//.. functions that accepts arguement(s)
const greetUser = function(name, country="Nig"){
    console.log(`Hi ${name} from ${country}`);
}

// greetUser("Boss", "Nigeria")
// greetUser("Mike", "Ghana")
// greetUser("Mike")


// example 2:
// write a function that add two numbers together
function sum2Numbers(a, b){
    console.log(a + b)
    console.log(`the summation of ${a} and ${b} is equal to ${a + b}`)
}

// sum2Numbers(5, 8)

//.. class work 
// ask the user to submit their weight and height, save these to variable. then create a function that accepts height and weight as an arguement and return/log the bmi of the or their body. take weight divided by height to the power of 2 ==> w/h^2


/*
***********************
lesson 20: MON 13/10/2025
***********************
*/
// Function continue

// Example 3: write a function that pluralize a word 

//  key
/*
 boy == boys
 wife == wives
 baby == babies
 ox == oxen
 sheep == sheep
 money
 trousers
 jeans
 water
*/

function pluralize(word){
    if(typeof word != "number"){
        word = word.toLowerCase()
        
        let originalWord = word

        let plainText = ["money", "jeans", "water", "trousers", "sheep"]
    
        if(plainText.includes(word)){
            console.log(word)
        }
        else if (word == "boy"){
            word = word + "s"
            console.log(word);
        }
        else if (word.endsWith("y")) {
            word = word.replace("y", "ies")
            console.log(word);
        }
        else if (word.endsWith("fe")) {
            word = word.replace("fe", "ves")
            console.log(word);
        }
        else {
            word = word+"s"
            console.log(`The plural version of ${originalWord} is  ${word}`);
        }
    }
   else {
        console.log("incorrect data type, pls enter only alphabet");

    }
}

// pluralize(20)
// pluralize("money")
// pluralize("water")
// pluralize("baby")


//.. DOM  -  Document Object Manipulation
// 
/*
*  ways of selecting element from the html file
1. getElementById()
2. getElementByClassName()
3. getElementByTagName()
4. querySelector()
5. querySelectorAll()

note: the most easiest to use is the querySelector() as its not restricted to a single format, it's universal (accept any format)
*/
// let headingOne = document.querySelector("#head")
let headingOne = document.querySelector("h1")

// console.log(headingOne);

/*
***********************
lesson 21: TUE 14/10/2025
***********************
*/

// manipulating the text content in the html tag
headingOne.textContent = "Javascript is interesting"
headingOne.innerHTML += " and also it is fun"

// using Js to style the element
headingOne.style.backgroundColor = "purple"
headingOne.style.color = "white"
headingOne.style.padding = "10px 20px"

// using Js to write an attribute
headingOne.setAttribute("class", "my_heading")
headingOne.setAttribute("another", "my_thing")

// using Js to write an attribute
headingOne.removeAttribute("another")

// using Js to create html element
let famousBtn = document.createElement("button")
famousBtn.textContent = "Buy"
famousBtn.setAttribute("disabled", "true")

// make the button enabled only when the subscription status is true
let subscribe = false
if (subscribe){
    famousBtn.removeAttribute("disabled")
}

// move the element to the html file 
let htmlHost = document.querySelector(".host")
htmlHost.appendChild(famousBtn)


//> class work
// create an anchor tag with the content "visit my favourite site here", fix the necessary content, and make sure it opens on another tab then push the element to the html file so it is visible to the users

//! solution
let anchor = document.createElement("a")
anchor.textContent = "visit my favourite site here"
anchor.setAttribute("href", "https://www.stackoverflow.com")
anchor.setAttribute("target", "_black")
htmlHost.appendChild(anchor)

// other method
anchor.textContent = "visit my favourite site here"
anchor.href = "https://www.stackoverflow.com"
anchor.target = "_blank"


//.. getting values from html input element
let userName = document.querySelector("#username")
let userPassword = document.querySelector("#userpassword")
let userEmail = document.querySelector("#useremail")
let btn = document.querySelector(".btn")

// btn.addEventListener("click", (e) => {
//     e.preventDefault()
//     console.log(userName.value, userPassword.value)
// })


/*
***********************
lesson 22: WED 15/10/2025
***********************
*/
// event continue

btn.addEventListener("click", (e) => {
    e.preventDefault()
    // database credentials
    let db_name, db_email, db_password
    db_name = "Bizmarrow"
    db_email = "biz@gmail.com"
    db_password = "year2025"

    // current user credentials
    let name, email, password 
    name = userName.value
    email = userEmail.value    // fix this
    password = userPassword.value 

    // verification logic
    if ( name === "" || password == "" || email == "" ){
        alert("pls fill in the form")
    }
    else if(password.length < 8){
        alert("pls fill in the password field")
    }
    else if(name === db_name && email === db_email && password === db_password){
        alert("login successfully")
        // navigate user to the next/protected page
    }
    else{
        alert("Incorrect credentials, please try again!")
    }
})

//.. math
// console.log(Math.abs(-45))
// console.log(Math.floor(34.23));
// console.log(Math.ceil(34.23));
// console.log(Math.trunc(34.23))
// console.log(Math.random() * 100)

//.. sample mini project (advice/quote generator web app)
let advice_bank, advice_text, next_btn, random_index
advice_text =document.querySelector(".advice_text")
next_btn =document.querySelector(".next_btn")
advice_bank  = ["eat healthy to live healthy ", "alway code", "deny all evidence even if you are caught redhanded"]


// next_btn.addEventListener("click", function(){
//     random_index = Math.trunc(Math.random() * advice_bank.length)
//     advice_text.textContent = advice_bank[random_index]
// })

// or
next_btn.addEventListener("click", next)
function next(){
    random_index = Math.trunc(Math.random() * advice_bank.length)
    advice_text.textContent = advice_bank[random_index]
}


//> additional assignment
// (1) download git on your laptop
// (2) create an account on github.com and vercel.com


/*
***********************
lesson 23: THU 16/10/2025
*********************** 
*/

// Ajax - asynchronous Javascript Xml

// final project


