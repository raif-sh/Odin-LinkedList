class LinkedList {
    // represents the full list
    constructor(node) {
        this.node = node;
    }

    // adds a new node containing value to the end of the list
    append(el) {
        // base case of empty list
        if (this.node === undefined) {
            this.node = new Node(el);
        } else {
            let current = this.node;

            while (current.next !== null) {
                current = current.next;
            }

            // create a new node with input value
            const appending = new Node(el);

            current.next = appending;
        } 
    }

    // add new node to start of the list
    prepend(el) {
        if (this.node === undefined) {
            this.node = new Node(el);
            return
        } else {
            // create new node with value
            const prepending = new Node(el);
            
            prepending.next = this.node;
            this.node = prepending;
        }
    }

    // Return total number of nodes in the list
    size() {
        // return empty list
        if (this.node === undefined) {
            return 0;
        }

        // keep track of current node and count
        let current = this.node;
        let count = 1;

        while (current.next !== null) {
            count++;
            current = current.next;
        }
        return count;
    }

    // returns the first node in the list
    head() {
        // return empty list
        if (this.node === undefined) {
            return null;
        } 
        return this.node;
    }

    // returns the last node in the list
    tail() {
        let current = this.node;
        
        // return empty list
        if (current === undefined) {
            return null;
        } 

        while (current.next !== null) {
            current = current.next;
        }
        return current;
    }

    // returns the node at the given `index`
    at(index) {
        let current = this.node;
        
        // return if input index is larger than current size of the list
        if (index > (this.size() - 1)){
            console.log("Error: Invalid index or exceeding current index")
            return
        } 

        // Iterate over the list to select node at index
        for (let i = 0; i < index; i++) {
            current = current.next;
        }
        return current;
        
    }

    // remove the last element of the list
    pop() {
        let current = this.node;

        // return empty list
        if (current === undefined) {
            return null;
        // handle one node case
        } else if (current.next === null) {
            this.node = undefined;
            return null;
        }
        
        // find second to last node and set that to current
        while (current.next.next !== null) {
            current = current.next;
        }

        // remove the connection to the last node
        current.next = null;
    }

    // returns true if the passed in value is in the list and otherwise returns false
    contains(value) {
        let current = this.node;

        // return empty list
        if (current === undefined) {
            return false;
        } 

        // iterate through the list
        while (current !== null) {
            // console.log("comparing: " + current.value + " against " + value)
            if (current.value === value) {
                return true;
            }
            current = current.next;
        }
        
        return false;
    }

    // returns the index of the node containing value or null if not found
    find(value) {
        let current = this.node;
        let valueIndex = 0;

        // return empty list
        if (current === undefined) {
            return null;
        } 

        // iterate through the list
        while (current !== null) {
            // console.log("comparing: " + current.value + " against " + value)
            if (current.value === value) {
                return valueIndex;
            }
            valueIndex++;
            current = current.next;
        }

        // not found so reset back to bull
        valueIndex = null;
        return valueIndex;
    }

    // represents linkedlist object as strings
    toString() {
        let current = this.node;

        // return empty list
        if (current === undefined) {
            return null;
        } 

        let string = "( " + current.value + " ) -> ";

        // iterate through the list
        while (current.next !== null) {
            current = current.next;
            string += "( " + current.value + " ) -> ";
        }
        
        string += "null";

        return string;

    }
    
}

class Node {
    // contains a value property and a nextNode property
    constructor(value = null, next = null) {
        this.value = value;
        this.next = next;
    }

}

export { LinkedList, Node }