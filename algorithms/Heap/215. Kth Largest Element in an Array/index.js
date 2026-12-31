/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
/* Input: nums = [3,2,1,5,6,4], k = 2
Output: 5 */
var findKthLargest = function (nums, k) {
    let heap = new MinHeap();
    for (let num of nums) {
        heap.insert(num);
        if(heap.size()>k){
            heap.removeMin();
        }
    }
    return heap.peek();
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
        if (this.size() === 0) return undefined;
        if (this.size() === 1) return this.heap.pop();
        let min = this.heap[0];
        this.heap[0] = this.heap[this.size() - 1];
        this.heap.pop();
        this.heapifyDown();
        return min;
    }
    root() {
        return this.heap[0];
    }
    size() {
        return this.heap.length;
    }
    buildHeap(arr) { }

    heapifyUp() {
        let index = this.size() - 1;
        while (index > 0) {
            let parentIndex = this.getParentIndex(index);
            if (this.heap[parentIndex] <= this.heap[index]) {
                break;
            }
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }

    heapifyDown() {
        let parent = 0;
        while (true) {
            let smallest = parent;
            let leftChildIndex = this.getLeftChildIndex(parent);
            let rightChildIndex = this.getRightChildIndex(parent);

            if (leftChildIndex < this.size() && this.heap[smallest] > this.heap[leftChildIndex]) {
                smallest = leftChildIndex;
            }
            if (rightChildIndex < this.size() && this.heap[smallest] > this.heap[rightChildIndex]) {
                smallest = rightChildIndex;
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
        return index * 2 + 1;
    }

    getRightChildIndex(index) {
        return index * 2 + 2;
    }
}