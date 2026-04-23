let n = Number(prompt("n="))
for (let i = 1; i <= 10; i++) {
    console.log(i * n);
}



let n1 = Number(prompt("n="))

if (n1 % 2 == 0) {
    console.log("juft")
} else {
    console.log("toq")
}




let a = Number(prompt("a="));
let b = Number(prompt("b="));

if (a > b) {
    console.log("kattasi: " + a);
} else if (b > a) {
    console.log("kattasi: " + b);
} else {
    console.log(" teng");
}




let yosh = Number(prompt("yosh="));
let yil = 2026

console.log(yil - yosh)





let aa = Number(prompt("a="));
let bb = Number(prompt("b="));
let c = Number(prompt("C="));

if (aa > bb && bb > c) {
    console.log("kattasi: " + aa);
} else if (bb > aa && bb > c) {
    console.log("kattasi: " + bb);
} else if (c > aa && c > bb) {
    console.log("kattasi: " + c);
} else {
    console.log(" teng");
}



let aaa = Number(prompt("a="));
let bbb = Number(prompt("b="));
let op = prompt("operator");


if (op == "+") {
    console.log(aaa + bbb)
} else if (op == "-") {
    console.log(aaa - bbb)
} else if (op == "/") {
    console.log(aaa / bbb)
} else if (op == "*") {
    console.log(aaa * bbb)
}
else {
    console.log("bunday operator yuq")
}

let a4 = Number(prompt("a="));
let natija = 0;
for (let i = 1; i < 4; i++) {
    natija = natija + i
}
console.log(natija)