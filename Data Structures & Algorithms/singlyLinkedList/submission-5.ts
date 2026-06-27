class LinkNode {
    public node: number;
    public next: LinkNode | null;

    constructor(val: number) {
        this.node = val;
        this.next = null;
    }
}

class LinkedList {
    private head: LinkNode;

    constructor() {
        this.head = null;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index: number): number {
    let curr: LinkNode | null = this.head;
    let i = 0;
    while (curr !== null && i < index) {
        curr = curr.next;
        i++;
    }
    if (curr === null) return -1;
    return curr.node;
}

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val: number): void {
        if (this.head === null) {
            this.head = new LinkNode(val);
        } else {
            let newHead: LinkNode = new LinkNode(val);
            newHead.next = this.head;
            this.head = newHead;
        }
        
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val: number): void {
        if (this.head === null) {
            this.head = new LinkNode(val);
            return;
        }
        let cur: LinkNode | null = this.head;
        while (cur.next !== null){
            cur = cur.next
        }
        cur.next = new LinkNode(val);
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index: number): boolean {
    if (this.head === null) return false;
    if (index === 0) {
        this.head = this.head.next;
        return true;
    }
    let cur: LinkNode = this.head;
    let prev: LinkNode | null = null;
    for (let i = 0; i < index; i++) {
        if (cur.next === null) return false;
        prev = cur;
        cur = cur.next;
    }
    prev!.next = cur.next;
    return true;
}

    /**
     * @return {number[]}
     */
    getValues(): number[] {
        let arr: number[] = [];
        let cur: LinkNode = this.head;
        while (cur !== null) {
            arr.push(cur.node)
            cur = cur.next
        }
        return arr;
    }
}
