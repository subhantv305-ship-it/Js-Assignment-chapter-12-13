// chapter 12-13 task 1

var char = prompt("Enter a character:");
var asciiCode = char.charCodeAt(0);

if (asciiCode >= 65 && asciiCode <= 90) {
    alert(char + " is an uppercase letter.");
} 
else if (asciiCode >= 97 && asciiCode <= 122) {
    alert(char + " is a lowercase letter.");
} 
else {
    alert(char + " is not a letter.");
}

//  task 2

var num1 = parseFloat(prompt("Enter the first number:"));
var num2 = parseFloat(prompt("Enter the second number:"));

if (num1 > num2) {
    alert(num1 + " is larger than " + num2);
}
else if (num2 > num1) {
    alert(num2 + " is larger than " + num1);
}
else {alert("Both numbers are equal.");
}

// task 3

var number = parseFloat(prompt("Enter a number:"));

if (number > 0) {
    alert(number + " is a positive number.");
}
 else if (number < 0) {
    alert(number + " is a negative number.");
}
 else {
    alert("The number is zero.");
}

//  task 4

var char = prompt("Enter a character:");

if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' ||
    char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') { 
    alert(char + " is a vowel.");
}
 else {
    alert(char + " is not a vowel.");
}       


//  task 5

var correctPassword = "Subhan123";
var enteredPassword = prompt("Enter your password:");

if (enteredPassword === "") {
    alert("Please enter your password.");
}
 else if (enteredPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password.");
}
 else {
    alert("Incorrect password.");
}

// task 6

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}

// task 7

var time = parseInt(prompt("Enter time in 24-hour format (e.g., 19:00 for 7 PM):"));

if (time >= 0 && time < 1200) {
    alert("Good morning!");
}
else if (time >= 1200 && time < 1700) {
    alert("Good afternoon!");
}
else if (time >= 1700 && time < 2100) {
    alert("Good evening!");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good night!");
}
 else {
    alert("Invalid time format.");
}
