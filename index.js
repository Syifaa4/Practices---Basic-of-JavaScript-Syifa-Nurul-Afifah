//2.a
console.log('Hello');
console.log("John")
console.log('You Can Call me "Santy"');
console.log("Go away, I'm Coding");
console.log('I am Sorry/nplease forgive me');

//b.what is output display??
let number1 = 3;
let number2 = 9;
let number3 = 7;
let number4 = 6;
let number5 = 2;
console.log(number1 + number2 - number3 * number4 / number5);
console.log(number1 + (number2 - number3)*number4 / number5);

//c
let conditionA = true;
let conditionB = false;
let conditionC = true;
let conditionD = false;
console.log(conditionA && conditionB || conditionC && !conditionD);

//d
let age = 9; 
let result = (age > 17) ? "Adults" : (age > 10) ? "Teenagers" : "Children";
console.log(result);

//e
let numA = 176;
let numB = 103;

console.log(numA & numB);
console.log(numA | numB);
console.log(numA ^ numB);
console.log(numA >> 2);
console.log(numB >> 2);
console.log(numA << 2);
console.log(numB << 2);

let numC = 1;
console.log(numC << 1);
console.log(numC << 2);
console.log(numC << 3);
console.log(numC << 4);
console.log(numC << 5);
console.log(numC << 6);
console.log(numC << 7);
console.log(numC << 8);

//f
let fullName = (fn,mn,ln) => {
    return `${fn} ${mn} ${ln}, ${getTitle()}`;
}

let getTitle = () =>{
    return "B.Sc"
}

console.log(fullName("John", "Dream", "Myung"));

//g
    //Operator == (Loose Equality)
console.log(5 == '5');

let angka = 10;
let teks = "10";
if (angka == teks){
    console.log("Sama (==) karena nilai dianggap setara walau tipenya berbeda");  
} else{
    console.log("Tidak Sama (==).");
}
    //Operator === (Strict Equality)
console.log(5 === '5');

if (10 === '10'){
    console.log("True, nilainya sama dan tipenya sama");    
} else{
    console.log("False, meskipun nilainya sama tapi tipenya berbeda");    
}

//h
    //Function Biasa
function salam(nama){
    return "Hallo, "+ nama;
}
console.log(salam("Shena"));
//Arrow Function
const sapa = (nama) =>{
    return "Hallo "+ nama;
}
console.log(salam("Shena"));// Output: Hallo, Shena
//Arrow Function Versi Singkat
const sapA = nama => "Hallo, "+ nama;
console.log(salam("Shena"));

