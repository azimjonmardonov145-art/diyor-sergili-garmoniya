let n = Number(prompt("n="))
for (let i = 1; i <= 10; i++) {
    console.log(i * n);
}

let n1 = Number(prompt("n="))

if(n1%2==0){
    console.log("juft")
}else{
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
let yil=2026

console.log(yil-yosh)


let a1 = Number(prompt("a="));
let b2 = Number(prompt("b="));
let c = Number(prompt("C="));
if (a1 > b1&&a1>c) {
    console.log("kattasi: " + a);
} else if (b1 > a1&&b1>c) {
    console.log("kattasi: " + b);
} else if (c > a1&&c>b1) {
    console.log("kattasi: " + c);
}  else {
    console.log(" teng");
}


let a2 = Number(prompt("a="));
let b3 = Number(prompt("b="));
let op = prompt("operator");


if(op == "+"){
    console.log(a2+b3)
}else if(op == "-"){
 console.log(a2-b3)
}else if(op == "/"){
 console.log(a2/b3)
}else if(op == "*"){
 console.log(a2*b3)
}
else{
    console.log("bunday operator yuq")
}

let a4 = Number(prompt("a="));
let natija = 0;
for (let i = 1; i < 4; i++) {
    natija = natija + i
}
console.log(natija)