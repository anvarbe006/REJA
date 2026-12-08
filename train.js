
console.log("========MIT_C_TASK=========") 


 checkContent = (word1, word2) => {
  if (typeof word1 !== "string" || typeof word2 !== "string") {
    return "Faqat string qabul qilinadi";
  }

  if (word1.length !== word2.length) {
    return "False: uzunligi bir-xil emas";
  }

  for (let index = 0; index < word1.length; index++) {
    if (!word2.includes(word2[index])) {
      return false;
    }
  }

  return true;
}

console.log(checkContent("hello", "olleh")); // true


console.log(checkContent("hello", "world")); // false


console.log(checkContent(1, 1));             // Faqat string qabul qilinadi

// MIT A gurux birgalikda qilingan task shunga hammanik birxil bolsa kerak 