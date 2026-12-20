function argument(a, b) {
    console.log(a + b);
}
argument(10, 20);

function avg(a,b ,c) {
    console.log((a + b + c) / 3);
} 

avg(10, 20, 30);


function numSum(n){
 
       let sum = 0;

       for(let i = 0; i < n; i++){
         
       
          sum += i;
        

       }

       return sum;
}

console.log(numSum(5));