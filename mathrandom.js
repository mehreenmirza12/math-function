let dice = Math.floor(Math.random() * 6) + 1;
console.log(dice);

let toss = Math.floor(Math.random() * 2);

if (toss === 0) {
  console.log("Head");
} else {
  console.log("Tail");
}

let score = Math.floor(Math.random() * 101);
console.log(score);

let luckyNumber = Math.floor(Math.random() * 50) + 1;
console.log(luckyNumber);

let discount = Math.floor(Math.random() * (30 - 5 + 1)) + 5;
console.log(discount + "% OFF");
