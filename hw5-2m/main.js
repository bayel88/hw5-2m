// 01
let name = "John";
let number = 100;
let string = `Hello my name is ${name}. I am ${number} years old.`;
console.log(string);


number = 101;
string = `Hello my name is ${name}. I am ${number} years old.`;
console.log(string); 



// 02
const obj = {
  name: "John",
  age: 30,
  skills: ["html", "css", "js"],
  work: "Google"
};

console.log(obj.skills[1]); 



// 03
const arr = [1, 2, 3, 4, 5, 6, [1, 2, 3]];
console.log(arr[6][1]); 



// 04
obj.work = "OpenAI";
obj.city = "San Francisco";

console.log(obj);
