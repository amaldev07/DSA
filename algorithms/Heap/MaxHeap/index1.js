class MaxHeap {
    constructor() {
        this.heap = [];
    }
    insert(val) {
        this.heap.push(val);
        this.heapifyUp();
    }
    removeRoot() {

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
            parent = index;
        }
    }
    heapifyDown() {

    }
    getParentIndex(index) { }
    getLeftChildIndex(index) { }
    getRightChildIndex(index) { }
}