/**
 * Pair class to store key-value pairs
 */
//  class Pair {
//      /**
//       * @param {number} key The key to be stored in the pair
//       * @param {string} value The value to be stored in the pair      
//       */
//     public key: number;
//     public value: string;
//     constructor(key, value) {
//          this.key = key;
//          this.value = value;
//     }
//  }
class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[][]}
     */
    insertionSort(pairs: Pair[]): Pair[][] {
        if (pairs.length === 0) return [];
        let sorted: Pair[][] = [];
        sorted.push([...pairs]);
        let curPairs = pairs;
        let len = pairs.length;
        for (let i = 1; i < len; i++) {
            let j = i;
            while (j > 0 && curPairs[j-1].key > curPairs[j].key) {
                let temp = curPairs[j];
                curPairs[j] = curPairs[j-1];
                curPairs[j-1] = temp;
                j--;
            }
            sorted.push([...curPairs]); // push once per outer iteration, swap or not
        }
        return sorted;
    }

    isSorted(pairs: Pair[]): boolean {
        for (let i = 0; i < pairs.length - 1; i++) {
            if (pairs[i].key > pairs[i+1].key) {
                return false;
            }
        }
        return true;
    }
}
