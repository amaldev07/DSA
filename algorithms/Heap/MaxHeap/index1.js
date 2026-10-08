class MaxHeap {
    constructor() {
        this.heap = [];
    }
    insert(val) {
        this.heap.push(val);
        this.heapifyUp();
    }
    removeRoot() {
        if (this.size() <= 1) return this.heap.pop();
        let max = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();
        return max;
    }
    size() {
        return this.heap.length;
    }
    root() {
        return this.heap[0];
    }

    heapifyUp() {
        let index = this.size() - 1;
        while (index > 0) {
            let parent = this.getParentIndex(index);
            if (this.heap[parent] >= this.heap[index]) {
                break;
            }
            [this.heap[parent], this.heap[index]] = [this.heap[index], this.heap[parent]];
            index = parent;
        }
    }
    heapifyDown(index = 0) {
        let parent = index;
        while (true) {
            let leftChild = this.getLeftChildIndex(parent);
            let rightChild = this.getRightChildIndex(parent);
            let biggest = parent;
            if (leftChild < this.size() && this.heap[leftChild] > this.heap[biggest]) {
                biggest = leftChild;
            }
            if (rightChild < this.size() && this.heap[rightChild] > this.heap[biggest]) {
                biggest = rightChild;
            }
            if (biggest === parent) {
                break;
            }
            [this.heap[parent], this.heap[biggest]] = [this.heap[biggest], this.heap[parent]];
            parent = biggest;
        }
    }
    getParentIndex(index) {
        return Math.floor((index - 1) / 2);
    }
    getLeftChildIndex(index) {
        return (index * 2) + 1
    }
    getRightChildIndex(index) {
        return (index * 2) + 2
    }
}