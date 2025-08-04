// etTimeout(() => {
//     console.log(0);
// }, 0);

// Promise.resolve(10).then(number => {
//     console.log(number);
// })

// // Async vs Sync
// // Async vs micro tack and macro task
// console.log(1);

// Promise.reject("Error pr").then(n => {
//     return n + 10
// }).then(n2 => {
//     console.log(n2 * 2);
// }).catch(err => {
//     console.log(err);
// })

// setInterval(() => {
//     fetch("https://dog.ceo/api/breeds/image/random")
// .then(res => res.json())
// .then(dog => {console.log(dog);
//         const img = document.createElement("img")
//         img.src = dog.message
//         img.style.width = "300px"
//         img.style.height = "300px"
//         const body = document.querySelector("body")
//         body.appendChild(img)
//     })
// }, 3000);

setInterval(() => {
  fetch('https://api.thecatapi.com/v1/images/search')
    .then(res => res.json())
    .then(data => { 
        const cat = data[0]
        console.log(cat);
        const img = document.createElement('img');
        img.src = cat.url;
        img.style.width = "300px";
        img.style.height = "400px";
      document.body.appendChild(img);
    })
}, 3000);