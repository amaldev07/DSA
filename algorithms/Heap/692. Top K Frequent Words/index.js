/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
var topKFrequent = function (words, k) {
    let minHeap = new Heap((a, b) => {
        a[1] - b[1]
    });
    let map = new Map();
    for (let word of words) {
        map.set(word, (map.get(word) || 0) + 1)
    }
    for (let [word, count] of map) {
        minHeap.insert([word, count]);
        if (minHeap.size() > k) {
            minHeap.extractRoot();
        }
    }
    let result = [];
    while (minHeap.size() > 0) {
        result.push(minHeap.extractRoot()[0]);
    }
    return result.reverse();

};