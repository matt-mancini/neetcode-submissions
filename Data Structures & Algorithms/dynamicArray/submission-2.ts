class DynamicArray {
    private capacity: number;
    private size: number;
    private data: number[];

    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.capacity = capacity;
        this.size = 0;
        this.data = new Array(capacity).fill(0)
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i: number): number {
        return this.data[i];
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i: number, n: number): void {
        this.data[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n: number): void {
        if (this.size === this.capacity){
            this.resize()
        }
        this.set(this.size, n);
        this.size++;
    }

    /**
     * @returns {number}
     */
    popback(): number {
        let pop = this.get(this.size-1)
        this.set(this.size, 0);
        this.size--;
        return pop;
    }

    /**
     * @returns {void}
     */
    resize(): void {
        this.capacity= this.capacity*2;
        let newArr = new Array(this.capacity).fill(0);
        for (let i = 0; i < this.capacity; i++){
            newArr[i] = this.data[i];
        }
        this.data = newArr;
    }

    /**
     * @returns {number}
     */
    getSize(): number {
        return this.size;
    }

    /**
     * @returns {number}
     */
    getCapacity(): number {
        return this.capacity;
    }
}
