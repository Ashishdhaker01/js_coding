let name = "Ashish"

let obj = {
    
    a : 10,
    b : 20,
    c : 30,
 
    avg() {
        let avg = (this.a + this.b + this.c)/3
        console.log(`${name} got marks is :  ${avg}` );
    }

} 
console.log(obj.avg());