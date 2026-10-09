/**
 * @param {number[]} nums
 * @return {number}
 */
/* 
Input: nums = [2,2,3,1]
Output: 1

Input: nums = [1,2]
Output: 2
*/
var thirdMax = function (nums) {
    let uniqNums = new Set(nums);
    if (uniqNums.size < 3) {
        return Math.max(...uniqNums)
    }

    let minHeap = new MinHeap();
    for (let num of uniqNums) {
        minHeap.insert(num);
        if (minHeap.size() > 3) {
            minHeap.extractRoot();
        }
    }
    return minHeap.root();
};