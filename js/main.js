// console.log("0");
// console.log("1");
// console.log("2");
// console.log("3");
// console.log("4");

for(var i = 0; i<5; i++){
    console.log(i);
}
console.log("---------");
// for in
var person = {
    firstName : "Dion",
    lastName : "Selca",
    age : 16
};
var text = '';

var z;
for(z in person){
    text = text + person[z] + " ";
}
console.log(text);

console.log("------------------------");
var names = ["Saimir","Dion","Lavdim"];
var y;
for(y of names){
    console.log(y);
}
console.log("-----------------------");
var txt = "javascript";
var x;
for(x of txt){
    console.log(x);
}

// while loop
var j = 0;
while(j<5){
    j = j+1;
    console.log(j);
}
console.log("-----------------------------");
var i = 7;
do{
    i = i+1;
    console.log(i);
}while(i<5);