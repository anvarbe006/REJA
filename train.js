
   //console.log("===========MIT- A - TASK=============")

    //console.log("nechta tilni bilasiz?")

const list = [
  "uxlayvermasdan nmadur organing", // 1 tillik Inson
  "2 tillik talaba uchinchi tillni oson ozlashtiradi ", // 2 tillik Inson
  "bu tillarni bilish bilan sizni yaxshi kelajak kutmoqda ", // 3 tillik Inson
  "bu bilim bilan yoshlarga investitsiya qiling, kurs oching ", // 6 tillik Inson
  "qoysezchi E aldash yaxshimas" // 0
];

 async function JavobBering(a) {
    if (typeof a !== "number") throw new Error("insert a number");
    else if(a <= 1) return (list[0]);
    else if( a > 1 && a <= 2) return (list[1]);
    else if( a > 2 && a <= 3) return (list[2]);
    else if( a > 3 && a <= 6) return (list[3]);
    else {
        return (list[4]);
    }
 }

//console.log("========== call, asyn / await===========")
async function run() {
    let javob = await JavobBering(20);
    console.log(javob);
   
}
run();



