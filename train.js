console.log(
  "=================================MIT_E_TASK=================================",
);
// done with group
const reverseTask = (word) => {
  const fullword = word.split("");
  const reverse = fullword.reverse();
  const collect = reverse.join("");
  console.log(collect);
};

reverseTask("doog");
