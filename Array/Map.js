let arr =  [ 
    {
        name : "Ashish",
        marks : 99
    },
     {
        name : "Ashish",
        marks : 99
    },
     {
        name : "Ashish",
        marks : 99
    }
];
   
  

let ans = arr.map((student) => {
    return student.marks/ 10;
}) 

console.log(ans);