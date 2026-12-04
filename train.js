""
console.log("========MIT_TASK_1=========") 



function countLetter(c, text) {
  let count = 0;
  for (const letter of text) {
    if (letter === c) {
      count++;
    }
  }
  return count;
}

const result = countLetter("e", "kwjdcbnwiewygweueeeee");
console.log("result:", result);