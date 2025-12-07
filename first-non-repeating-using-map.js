const str = 'aabbcddf';
let result;
let map = new Map();
for(let char of str) {
    map.set(char, (map.get(char) || 0) + 1 );
}

for (let [val, count] of map) {
    console.log(val + ':' + count);
}

for(let char of str) {
    if (map.get(char) == 1) {
        result = char;
        break;
    } 
}
 
console.log(result);