// ამოცანა 1
let arr = [3, 8, 1, 9];
let result = 0;
  
for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 2) {
         result = result + arr[i] * i; 
    } 
}
console.log(result);

// [3, 8, 1, 9] - [0, 1, 2, 3](ინდექსები). 
// arr[0]=3, 3 > 2. result = 0 + 3 * 0 = 0.
// arr[1]=8. 8 > 2. result = 0 + 8 * 1 = 8.
// arr[2]=1. 1 > 2. მცდარია.
// arr[3]=9. 9 > 2. result = 8 + 9 * 3 = 35.
// პასუხია: 35.

// ამოცანა 2
let nums = [10, 20, 30, 40];
nums.push(nums[0] + nums[3]);
nums.shift();
nums.unshift(nums.length);
nums.pop();
console.log(nums);
console.log(nums.length);

// nums.push(nums[0] + nums[3]); ანუ 10 + 40 = 50. ეს რიცხვი ემატება ბოლოში. ხდება [10, 20, 30, 40, 50];
// nums.shift - ანუ შლის პირველ ელემენტს და ხდება [20, 30, 40, 50];
// nums.unshift(nums.length) - დასაწყვისში ვამატებთ სიის სიგრძის ტოლ რიცხვს ანუ 4 და გახდება [4, 20, 30, 40, 50];
// nums.pop - შლის ბოლო ელემენტს და გახდება [4, 20, 30, 40];
// console.log(nums) - [4, 20, 30, 40];
// console.log(nums.length) - 4;

// ამოცანა 3
let n = 1234;
let s = 0;
while (n > 0) {
s = s + n % 10;
n = Math.floor(n / 10);
}
console.log(s);

// s = 0 + 1234 % 10 = 0 + 4 = 4;
// n = Math.floor(1234/10) = Math.floor(123.4) = 123
// ახლა იგივე n = 123-თვის;
// s = 4 + 3 = 7;
// n = 12;
// n = 12-თვის;
// s = 7 + 2 = 9;
// n = 1;
// n = 1-თვის;
// s = 9 + 1 = 10;
// n = 0. - აქ მთავრდება ციკლი;
// console.log(s) = 10;

// ამოცანა 4
let words = ["sun", "moon", "star"];
let text = "";
for (let i = words.length - 1; i >= 0; i--) {
text = text + words[i].toUpperCase().slice(0, 2);
}
console.log(text);

// let i = 2; i >= 0; i--
// text = "" + STAR(0, 1 ინდექსს იღებს) = ST. TEXT = ST ;
// იგივე i = 1-თვის ;
// TEXT = ST + MOON(MO) = STMO;
// იგივე i = 0-თვის;
// TEXT = STMO + SUN(SU) = STMOSU;
// მერე წყდება ციკლი.
// console.log(text) = STMOSU;

// ამოცანა 5
let prices = [5, 12, 7, 20];
let total = 0;
for (let i = 0; i <= prices.length; i++) {
total = total + prices[i];
}
console.log(total);

// დაიბეჭდება NaN.
// i <= prices.length. მაქსიმალური i გვაქვს 3, ხოლო სიგრძეა 4. და ბოლო იტერაცია ზედმეტად მოხდება.

// let prices = [5, 12, 7, 20];
// let total = 0;
// for (let i = 0; i < prices.length; i++) {
//     total = total + prices[i];
// }
// console.log(total);

// ამოცანა 6
// let numbers = [2, 4, 6, 8];
// let i = 0;
// while (i < numbers.length) {
// numbers[i] = numbers[i] * 2;
// }
// console.log(numbers);

// ეს კოდი გამოიწვევს უსასრულო ლუპს.
// i < numbers.length ამ ნაწილში ჩაიციკლება კოდი.

// let numbers = [2, 4, 6, 8];
// let i = 0;
// while (i < numbers.length) {
//     numbers[i] = numbers[i] * 2;
//     i++;
// }
// console.log(numbers);

// ამოცანა 7
// მოცემულია მასივი: [14, 7, 32, 25, 9]. ციკლის გამოყენებით იპოვეთ მასივის უდიდესი
// და უმცირესი ელემენტი და თითოეულის ინდექსი (პოზიცია მასივში). გამოიტანეთ ოთხივე
// მნიშვნელობა console.log()-ით. (Math.max და Math.min არ გამოიყენოთ.)
// პირველი ინდექსიდან იმიტომ ვიწყებთ შედარებას, რომ max(min) ისედაც 0 ინდექსის ტოლია.

let scores = [14, 7, 32, 25, 9];

let max = scores[0];
let maxIndex = 0;

let min = scores[0];
let minIndex = 0;

for (let i = 1; i < scores.length; i++) {
    if (scores[i] > max) {
        max = scores[i];
        maxIndex = i;
    }

    if (scores[i] < min) {
        min = scores[i];
        minIndex = i;
    }
}

console.log(max);
console.log(maxIndex);
console.log(min);
console.log(minIndex);

// ამოცანა 8
// მოცემულია მასივი: let numbers = [3, 5, 3, 8, 5, 9, 8]; ციკლისა და includes()-ის
// გამოყენებით შექმენით ახალი მასივი unique, რომელშიც თითოეული რიცხვი მხოლოდ
// ერთხელ იქნება (თავდაპირველი რიგითობით). გამოიტანეთ unique მასივი. მოსალოდნელი
// შედეგი: [3, 5, 8, 9]

let numbers = [3, 5, 3, 8, 5, 9, 8];
let unique = [];

for (let i = 0; i < numbers.length; i++) {
    if (!unique.includes(numbers[i])) {
        unique.push(numbers[i]);
    }
}

console.log(unique); 

// ამოცანა 9
// while ციკლისა და prompt()-ის გამოყენებით მომხმარებელს რიცხვები შეაყვანინეთ მანამ,
// სანამ ის 0-ს არ შეიყვანს. ყველა შეყვანილი რიცხვი (0-ის გარდა) შეინახეთ მასივში. ბოლოს
// გამოიტანეთ, რამდენი რიცხვი შეიყვანა და რომელია მათ შორის უდიდესი. თუ პირველივე
// შეყვანილი რიცხვი 0-ია, გამოიტანეთ ტექსტი „რიცხვები არ შეყვანილა“. (გახსოვდეთ:
// prompt() ტექსტს აბრუნებს, საჭიროა Number()-ით გადაყვანა.)

let enteredValues = [];
let input = Number(prompt("შეიყვანეთ რიცხვი:"));

while (input !== 0) {
    enteredValues.push(input);
    input = Number(prompt("შეიყვანეთ ახალი რიცხვი:"));
}

if (enteredValues.length === 0) {
    console.log("რიცხვები არ შეყვანილა");
} else {
    let largest = enteredValues[0];

    for (let i = 1; i < enteredValues.length; i++) {
        if (enteredValues[i] > largest) {
            largest = enteredValues[i];
        }
    }

    console.log("შეყვანილი რიცხვების რაოდენობა:", enteredValues.length);
    console.log("უდიდესი რიცხვი:", largest);
}

// ამოცანა 10
// შექმენით მასივი fib, რომელშიც თავიდანვე იქნება ორი ელემენტი: 0 და 1. for ციკლითა
// და push()-ით შეავსეთ იგი ისე, რომ მასივში იყოს ფიბონაჩის პირველი 10 რიცხვი (ყოველი
// შემდეგი რიცხვი წინა ორის ჯამია: 0, 1, 1, 2, 3, ...). შემდეგ გამოიტანეთ მასივიც და იმ
// ელემენტების ჯამიც, რომლებიც მასივში ლუწ ინდექსებზე დგანან (0, 2, 4, 6, 8).

let fib = [0, 1];

for (let i = 2; i < 10; i++) {
    let next = fib[i - 1] + fib[i - 2];
    fib.push(next);
}

let evenIndexSum = 0;
for (let i = 0; i < fib.length; i += 2) {
    evenIndexSum += fib[i];
}

console.log(fib);
console.log("ლუწ ინდექსებზე მდგომი ელემენტების ჯამი:", evenIndexSum);

// ამოცანა 11
// მოცემულია მასივი let arr = [1, 2, 3, 4, 5, 6]; და რიცხვი let k = 2;. ციკლის,
// shift()-ისა და push()-ის გამოყენებით გადაწიეთ მასივის ელემენტები მარცხნივ k პოზიციით
// (ყოველ ბიჯზე პირველი ელემენტი ბოლოში გადადის). გამოიტანეთ მიღებული მასივი.
// მოსალოდნელი შედეგი: [3, 4, 5, 6, 1, 2]

let items = [1, 2, 3, 4, 5, 6];
let k = 2;

for (let i = 0; i < k; i++) {
    let first = items.shift();
    items.push(first);
}

console.log(items); 

// ამოცანა 12
// მოცემულია მასივი let arr = [4, 9, 2, 9, 4]; შეამოწმეთ, არის თუ არა იგი
// სიმეტრიული, ანუ იკითხება თუ არა ერთნაირად თავიდანაც და ბოლოდანაც (პირველი
// ელემენტი უდრის ბოლოს, მეორე — ბოლოსწინას და ა.შ.). გამოიტანეთ „სიმეტრიულია“ ან „არ
// არის სიმეტრიული“. კოდი უნდა მუშაობდეს ნებისმიერი სიგრძის მასივისთვის.

let values = [4, 9, 2, 9, 4];
let isSymmetric = true;

for (let i = 0; i < Math.floor(values.length / 2); i++) {
    if (values[i] !== values[values.length - 1 - i]) {
        isSymmetric = false;
        break;
    }
}

if (isSymmetric) {
    console.log("სიმეტრიულია");
} else {
    console.log("არ არის სიმეტრიული");
}
 