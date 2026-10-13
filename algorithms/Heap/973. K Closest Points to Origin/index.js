/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
var kClosest = function (points, k) {
    let maxHeap = new Heap((a, b) => b[1] - a[1]);
    for (let point of points) {
        let distance = Math.sqrt(point[0]) + Math.sqrt(point[1]);
        heap.insert([point, distance]);
        if (heap.size() > k) {
            heap.extractRoot();
        }
    }
    let result = [];
    while (heap.size() > 0) {
        result.push(heap.extractRoot());
    }
    return result;
};