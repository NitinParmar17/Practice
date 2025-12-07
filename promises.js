async function add(val1, val2) {
    return new Promise(function (resolve, reject) {
        resolve(val1 + val2);
    })
}

async function runCode() {
    const sum = await add(2,3);
    console.log(sum);
}

runCode();

// function add(val1, val2) {
//     return new Promise(function (resolve, reject) {
//         resolve(val1 + val2);
//     })
// }

// const sum = add(2,3);
// // console.log(sum);

// sum.then((result) => {
//     console.log(result);
// })
// .catch((err) => {
//     console.log(err);
// })