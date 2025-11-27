# Linked List Implementation (JavaScript)

A comprehensive linked list implementation built from scratch as a practice project to understand data structures and algorithms in JavaScript.

## Overview

This project implements a singly linked list from scratch using ES6 classes. It was developed as a learning exercise to understand pointer manipulation, traversal algorithms, and fundamental data structure concepts.

## Features

### Core Operations
- ✅ **`append(value)`** - Add a new node to the end of the list
- ✅ **`prepend(value)`** - Add a new node to the beginning of the list
- ✅ **`pop()`** - Remove and return the last node from the list

### Search & Access Operations
- ✅ **`contains(value)`** - Check if a value exists in the list (returns boolean)
- ✅ **`find(value)`** - Find the index of a value (returns index or null)
- ✅ **`at(index)`** - Get the node at a specific index
- ✅ **`head()`** - Return the first node in the list
- ✅ **`tail()`** - Return the last node in the list

### Utility Operations
- ✅ **`size()`** - Return the total number of nodes
- ✅ **`toString()`** - Visual representation of the list structure

## Usage

```javascript
import { LinkedList, Node } from "./app.js";

// Create a new linked list
const list = new LinkedList();

// Add elements
list.append("dog");
list.append("cat");
list.prepend("bird");

// Search and access
console.log(list.contains("cat"));     // true
console.log(list.find("dog"));         // 1
console.log(list.at(2));              // Node with value "cat"
console.log(list.size());             // 3

// Remove elements
list.pop();                          // Removes last element

// Visualize
console.log(list.toString());        // "( bird ) -> ( dog ) -> ( cat ) -> null"
```

## Project Structure

```
linked-list/
├── app.js           # LinkedList and Node class implementations
├── main.js          # Usage examples and testing
└── README.md        # This file
```

## Key Learning Outcomes

### Concepts Mastered
- **Pointer manipulation** - Understanding how nodes reference each other
- **Traversal algorithms** - Walking through data structures safely
- **Edge case handling** - Empty lists, single nodes, invalid indices
- **Memory management** - Understanding how references work in JavaScript

### Common Challenges Overcome
- Maintaining head pointer updates when prepending nodes
- Finding the "second-to-last" node for operations like `pop()`
- Handling empty vs. non-empty list scenarios
- Preventing infinite loops in traversal

### Implementation Highlights
- **Efficient traversal** - Using temporary variables to preserve list structure
- **Proper null handling** - Managing empty list states consistently
- **Clean API design** - Intuitive method names and return values
- **Error handling** - Graceful handling of invalid inputs

## Future Enhancements

Potential features to add for further learning:
- `insertAt(index, value)` - Insert at specific position
- `removeAt(index)` - Remove from specific position
- `remove(value)` - Remove a specific value
- `reverse()` - Reverse the list in-place
- `toArray()` - Convert to regular array
- Iterator support for `for...of` loops

## Technical Notes

- **Language**: JavaScript (ES6)
- **Pattern**: Singly linked list (each node points to next)
- **Node Structure**: `{ value: any, next: Node | null }`
- **List Structure**: Maintains reference to head node only

## Running the Project

1. Clone or download the files
2. Run with Node.js: `node main.js`
3. Modify `main.js` to experiment with different operations

---

*This project serves as a foundational understanding of linked lists and pointer-based data structures.*
