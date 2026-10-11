/**
 * @param {string[]} nums
 * @param {number} k
 * @return {string}
 */
/* 
Input: nums = ["3","6","7","10"], k = 4
Output: "3"

Input: nums = ["2","21","12","1"], k = 3
Output: "2"
["1","2","12","21"].
 */
var kthLargestNumber = function (nums, k) {
    let minHeap = new MinHeap();
    for (let num of nums) {
        minHeap.insert(BigInt(num));
        if (minHeap.size() > k) {
            minHeap.extractRoot();
        }
    }
    return minHeap.root() + '';
};