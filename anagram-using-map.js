const arr = ["eat", "tea", "tan", "ate", "nat", "bat"];;

let map = new Map();
for(let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
    let val = arr[i].split('').sort().join('');
    if (!map.has(val)) {
        map.set(val, []);
    }

    map.get(val).push(arr[i]);
}
 
console.log(map);
console.log(Array.from(map.values()));