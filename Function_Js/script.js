function myFuncation(msg) {
    console.log(msg);
    console.log("We are learning Js :");
}

myFuncation("JavaScript");
const arrSum = (a, b) => {
    console.log(a + b);
}

const arrMul = (a, b) => {
    console.log(a * b);
}
var count = 0;
function coutVowels(str) {
    for (let ch of str) {
        if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            count++;
        }
    }
    console.log(count);
}

let arr = [1, 2, 3, 5, 6, 7];
arr.forEach(function printVal(val) {
    console.log(val);

})