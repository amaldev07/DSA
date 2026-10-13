/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
/* 
Example 1:
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]

Example 2:
Input: nums = [1], k = 1
Output: [1]

Example 3:
Input: nums = [1,2,1,2,1,2,3,1,3,2], k = 2
Output: [1,2]
*/
var topKFrequent = function (nums, k) {
    let numsMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        numsMap.set(nums[i], (numsMap.get(nums[i]) || 0) + 1);
    }

    let minheap = new Heap((a, b) => a[1] - b[1])
    for (let num of numsMap) {
        minheap.insert(num);
        if (minheap.size() > k) {
            minheap.extractRoot();
        }
    }

    let result = [];
    while (minheap.size() > 0) {
        result.push(minheap.extractRoot()[0]);
    }
    return result;
};