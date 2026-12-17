console.log(
  "=================================MIT_K_TASK=================================",
);

function countVowels(word) {
  const vowels = "aeiou";
  let result = 0;

  for (const letter of word.toLowerCase()) {
    if (vowels.includes(letter)) {
      result++;
    }
  }
  return result;
}
console.log(countVowels("hello"));
