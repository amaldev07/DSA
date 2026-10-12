/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
/* 
Example 1:
Input: nums = [2,1,3,3], k = 2
Output: [3,3]
Explanation:
The subsequence has the largest sum of 3 + 3 = 6.

Example 2:
Input: nums = [-1,-2,3,4], k = 3
Output: [-1,3,4]
Explanation: 
The subsequence has the largest sum of -1 + 3 + 4 = 6.

Example 3:
Input: nums = [3,4,3,3], k = 2
Output: [3,4]
Explanation:
The subsequence has the largest sum of 3 + 4 = 7. 
Another possible subsequence is [4, 3].
*/
var maxSubsequence = function (nums, k) {
    let minHeap = new MinHeap();
    for (let num of nums) {
        minHeap.insert(num);
        if (minHeap.size() > k) {
            minHeap.extractRoot();
        }
    }
    let sum = 0;
    while (minHeap.size() > 0) {
        sum = sum + minHeap.extractRoot();
    }
    return sum;
};