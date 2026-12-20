console.log(
  "=================================MIT_L_TASK=================================",
);

// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan
// stringni qaytarsin. MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc".

function splitWords(text) {
  let words = text.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    result.push(words[i].split("").reverse().join(""));
  }
  return result.join(" ");
}
console.log(splitWords(" we like coding "));
