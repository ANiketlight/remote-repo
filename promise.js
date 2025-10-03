console.log("this is promise file");

let prom1 = new Promise((resolove, reject)=>{
    setTimeout(() => {
        console.log("i am promise 1 and i am resolved")
        resolove("Aniket ")
    },2000);

})

prom1.then((a)=>{
        console.log(a);
    });
