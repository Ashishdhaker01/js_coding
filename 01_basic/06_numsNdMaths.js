let number = 100;

console.log(number);

 const balan = new Number(number);

 console.log(balan.toString().length);
 console.log(balan.toFixed(2));

// +++++++++++++++ Maths ++++++++++

console.log(Math)
console.log(Math.abs(-4));
console.log(Math.round());
console.log(Math.min(4 , 6 , 8 , 1));
console.log(Math.floor(4.6));
console.log(Math.ceil(4.6)); 


//Import Math randon using more 

console.log((Math.random() * 10) + 1);

//Math Value over here 
const min = 10
const max = 20;
console.log(Math.floor(Math.random() * (max - min +1) ) + min)