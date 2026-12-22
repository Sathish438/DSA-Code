function groupAnagrams(arr) {
    const m = new Map();
    for(const str of arr) {
        const sortedStr = str.split('').sort().join('');
        if(!m.has(sortedStr)) {
            m.set(sortedStr, []);
        }
        m.get(sortedStr).push(str);
    }
    return Array.from(m.values());
}

console.log(groupAnagrams(["act", "god", "cat", "dog", "tac"]));