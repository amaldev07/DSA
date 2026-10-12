class MinHeap {
    constructor(compare = (a, b) => a - b) {
        this.compare = compare;
        this.heap = [];
    }
    insert(val) {
        this.heap.push(val);
        this.heapifyUp();
    }

    removeMin() {
        if (this.size() === 0) return undefined;
        if (this.size() === 1) return this.heap.pop();
        let min = this.heap[0];
        this.heap[0] = this.heap[this.size() - 1];
        this.heap.pop();
        this.heapifyDown();
        return min;
    }
    peek() {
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
            if (this.compare(this.heap[parentIndex], this.heap[index]) <= 0) {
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

            if (leftChildIndex < this.size() && this.compare(this.heap[smallest], this.heap[leftChildIndex]) > 0) {
                smallest = leftChildIndex;
            }
            if (rightChildIndex < this.size() && this.compare(this.heap[smallest], this.heap[rightChildIndex]) > 0) {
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