class Node {
    constructor(value, parentNode = null) {
        this.value = value;
        this.parent = parentNode;
        this.children = [];
    }

    addNode(path) {
        const segements = path.split('/');
        if(segements.length === 0) return;
        if(segements.length === 1) {
            const newNode = new Node(segements[0], this);
            console.log(newNode, 'nn')
            console.log(this, 'this')
            this.children.push(newNode);
            return {node: newNode, index: this.children.length - 1};
        };
        const existingNode = this.children.find(child => child.value === segements[0]);
        if(existingNode) {
            existingNode.addNode(segements.slice(1).join('/'), this);
        } else {
            const node = new Node(segements[0], this);
            node.addNode(segements.slice(1).join('/'), this);
            this.children.push(node);
            // return {node: node, index: this.children.length - 1};
        }
    }

    removeNode(path) {
        const segements = path.split('/');
        if(segements.length === 0) return;
        if(segements.length === 1) {
            const existingNodeIndex = this.children.findIndex(child => child.value === segements[0]);
            if(existingNodeIndex < 0) {
                throw new Error('No matching segment found!');
            }
            this.children.splice(existingNodeIndex, 1);
        }
        if(segements.length > 1) {
            const existingNode = this.children.find(child => child.value === segements[0]);
            if(existingNode) {
                existingNode.removeNode(segements.slice(1).join('/'))
            } else {
                throw new Error('No matching segment found!' + segements[0]);
            }
        }
    }

    // find(value) {
    //     for(const child of this.children) {
    //         if(child.value === value) {
    //             return child;
    //         }
    //         const nestedChildNode = child.find(value);
    //         if(nestedChildNode) {
    //             return nestedChildNode;
    //         }
    //     }
    // }

    find(value) {
        // console.log(this, 'this')
        for(const child of this.children) {
            if(child.value === value) {
                return child;
            }
        }
        for(const child of this.children) {
            const nestedChildNode = child.find(value);
            if(nestedChildNode) {
                return nestedChildNode;
            }
        }
    }
}

class Tree {
    constructor(value) {
        this.root = new Node(value);
    }

    add(path) {
        this.root.addNode(path)
    }
    remove(path) {
        this.root.removeNode(path);
    }
    find(value) {
        return this.root.find(value);
    }
}

const tree = new Tree('/');
tree.add('documents/personal/tax.docx')
tree.add('documents/tax1.docx')
tree.add('games/cod.exe')
tree.add('games/cod1.exe')
// console.log(tree)
// tree.remove('games/cod1.exe')
console.log(tree)
console.log(tree.find('cod1.exe'))
