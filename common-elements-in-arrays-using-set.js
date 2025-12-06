let arr1 = [1,2,3,4];
let arr2 = [3,4,5,6,3];
let result = [];
let resultSet = new Set();

let set = new Set(arr1);

for(let val of arr2) {
    if (set.has(val)) {
        result.push(val);
        resultSet.add(val);
    }
}

console.log(result);
console.log(resultSet);
console.log([...resultSet]);
console.log(Array.from(resultSet));