//1
result= 5 + 5 + `5`;

console.log(result);
console.log(typeof result);

//2
let email = "myemail@gmail.com";//не хочу тут писати свій оріг емейл
let hasSymbol = email.includes("@");
let length = email.length;

console.log("Чи має знак @?", hasSymbol);
console.log("Скільки символів?", length);

//3
let name1 = "My";
let name2 = "name";
let name3 = "is";
let fullName = name1 + " " + name2 + " " + name3 + " ";
fullName = fullName + "Viktor";

console.log(fullName);

//4
let userName = "Олександро";
let payment = "300";

alert(`Дякуємо, ${userName}! До сплати ${payment} гривень.`);