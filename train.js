
console.log("========MIT_B_TASK=========") 

    

const countDigits = (text) => {
  let count = 0;
  for (const ele of text) {
    if ( ele >= "0" && ele <= "9" ) {
      count++;
    }
    // console.log(ele)
  }
  return count;
}
const javob = countDigits("nn4488cc00dd55ss")
console.log("javob:", javob)



