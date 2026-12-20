function multipleGreet( name, count) {

    for(let i = 0; i < count; i++) {
       name()
    }

}


let greet = function(){

    console.log("Hello, Ashish!");
}

multipleGreet(greet, 20);
