// Linked List

class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(value){
         const node = new Node(value)
         this.head = node;
         this.tail = this.head;
         this.lenght = 1;
    }

    push(value){
        const node = new Node(value);
        if(!this.head){
            this.head = node;
            this.tail = this.head;
            this.lenght = 1
        }else{
            this.tail.next = node;
            this.tail = node;
            this.lenght = this.lenght + 1;
        }
        return this
    }

    pop(){
        if(!this.head) return this.head;
        let temp = this.head;
        let prev = null;
        while(temp.next != null){
            prev = temp;  // 2 - 3 - 4 - 5-null
            temp = temp.next;
        }
        this.tail = prev;
        return temp;
    }
    
    iterate(){
        if(!this.head) return "empty";
        let p = this.head;
        while(p != this.tail){
            console.log(p.value);
            p = p.next;
        }
    }
}

const List1 = new LinkedList(1);

List1.push(2);
console.log(List1.push(3));
console.log(List1.iterate());
console.log(List1.pop());
List1.iterate();