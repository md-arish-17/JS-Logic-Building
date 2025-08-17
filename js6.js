//Write a program to calculate Simple Interest.

let p = parseFloat(prompt("Enter Principle"))
let r = parseFloat(prompt("Enter Rate"))
let t = parseFloat(prompt("Enter Time"))

let simpleInterest = parseFloat((p*r*t)/100)
console.log(simpleInterest)