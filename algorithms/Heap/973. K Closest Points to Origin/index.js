/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
var kClosest = function (points, k) {
    let maxHeap = new Heap((a, b) => b[1] - a[1]);
    for (let point of points) {
        let distance = (point[0] ** 2) + (point[1] ** 2);
        maxHeap.insert([point, distance]);
        if (maxHeap.size() > k) {
            maxHeap.extractRoot();
        }
    }
    let result = [];
    while (maxHeap.size() > 0) {
        result.push(maxHeap.extractRoot()[0]);
    }
    return result;
};