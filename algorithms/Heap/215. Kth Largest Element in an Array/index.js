/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
/* 
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5 
*/
var findKthLargest = function (nums, k) {
    let heap = new MinHeap();
    for (let num of nums) {
        heap.insert(num);
        if (heap.size() > k) {
            heap.extractRoot();
        }
    }
    return heap.root();
};

class MinHeap {
    constructor() {
        this.heap = [];
    }
    insert(val) {
        this.heap.push(val);
        this.heapifyUp();
    }
    extractRoot() {
        if (this.size() <= 1) return this.heap.pop();
        let min = this.root();
        this.heap[0] = this.heap.pop();
        this.heapifyDown();
        return min;
    }
    root() {
        return this.heap[0];
    }
    size() {
        return this.heap.length;
    }

    heapifyUp() {
        let index = this.size() - 1;
        while (index > 0) {
            let parent = this.getParentIndex(index);
            if (this.heap[index] >= this.heap[parent]) {
                break;
            }
            [this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]];
            index = parent;
        }
    }

    heapifyDown(index = 0) {
        let parent = index;
        while (true) {
            let smallest = parent;
            let leftChild = this.getLeftChildIndex(parent);
            let rightChild = this.getrightChildIndex(parent);
            if (leftChild < this.size() && this.heap[leftChild] < this.heap[smallest]) {
                smallest = leftChild;
            }
            if (rightChild < this.size() && this.heap[rightChild] < this.heap[smallest]) {
                smallest = rightChild;
            }
            if (smallest === parent) {
                break;
            }
            [this.heap[smallest], this.heap[parent]] = [this.heap[parent], this.heap[smallest]];
            parent = smallest;
        }
    }

    getParentIndex(index) {
        return Math.floor((index - 1) / 2);
    }
    getLeftChildIndex(index) {
        return (index * 2) + 1;
    }
    getrightChildIndex(index) {
        return (index * 2) + 2;
    }
}