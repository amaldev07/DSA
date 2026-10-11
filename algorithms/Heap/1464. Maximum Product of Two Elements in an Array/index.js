/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let minHeap =  new MinHeap();
    for(let num of nums){
        minHeap.insert(num);
        if(minHeap.size()>2){
            minHeap.extractRoot();
        }
    }
    return (minHeap.extractRoot()-1) * (minHeap.extractRoot()-1);
};