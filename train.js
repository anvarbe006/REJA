console.log(
  "=================================MIT_M_TASK=================================",
);

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
//  hosil bolgan objectlarni array ichida qaytarsin.
//  MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}].

// ozm nma bolyatganini tushunish uchun tuzdm

function getsquareNumbers(numbers) {
  let result = numbers * numbers;
  return result;
}
const return2 = getsquareNumbers(4);
console.log("return2:", return2);

// gurux bilan va funktionni tolliq bizdan nima sorayatganni tushunish uchun (mohiyatni) AI dan yordam oldik

function getSquareNumbers(numbers) {
  const result = []; // bõsh array

  for (const num of numbers) {
    // loop: array ichiga kiritilgan qiymatlarning ozini qiymati va kvadiratini korsatish loopi va bu har bir kiritilgan qiymatga shu qoidani qollaydi
    const obj = {
      number: num, // arrayga kiritilgan sonning ozini qiymatini korsatadi
      square: num * num, // va osha sonni oziga kopaytiradi shunda osha sonni kvadiratini olishimiz mumkun
    };

    result.push(obj); // bu objectni resultga push qiladi
  }

  return result; // bizga umumiy natijani terminalda return qiladi
}

console.log(getSquareNumbers([1, 2, 3]));
