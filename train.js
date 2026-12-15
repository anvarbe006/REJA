console.log(
  "=================================MIT_F_TASK=================================",
);
console.log(
  "=====          F            task: gurux bilan 1             =======",
);

function findDoublers(soz) {
  for (let i = 0; i < soz.length; i++) {
    if (soz.slice(i + 1).includes(soz[i])) {
      return true;
    }
  }
  return false;
  //console.log("Bunday bir xil harfli soz mavjud emas");
}

const result = findDoublers("bekk");
console.log(result);

console.log(
  "=====        F           task: ozgina ozgartirish    2               =======",
);

function hasDoubleLetter(word) {
  for (let i = 0; i < word.length - 1; i++) {
    if (word[i] === word[i + 1] || word.slice(i + 1).includes(word[i])) {
      return true;
    }
  }

  return false;
}

console.log(hasDoubleLetter("lhelo")); // true

console.log(
  "=====         F           task: ozm cloudda boshqa shablon sorab tuzdm   3           =======",
);

function twoWords(word) {
  for (let i = 0; i < word.length; i++) {
    for (let j = i + 1; j < word.length; j++) {
      if (word[i] === word[j]) {
        return true;
      }
    }
  }
  return false;
}

console.log(twoWords("aqosnay"));
// const result = twoWords("bek");
