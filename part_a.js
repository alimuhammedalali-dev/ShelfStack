class LibraryItem {
    isAvailable = true;         //يمكن ان يدخلها المستخدم هنا ساجعلها هكذا وان وجب التعديل عليها يمكن ذلك فهي عامة 
    constructor(id,title){
        this.id = id;
        this.title = title;
    }
    describe(){
        console.log(`the id of book: ${this.id}
            name is: ${this.title}
            is book available: ${this.isAvailable}`);
    }
    borrow(){                       //استعارة الكتاب
        if (this.isAvailable) {
            this.isAvailable = false;
            console.log(`book ${this.title} was successfully borrowed`);
        }else
            console.log(`The book ${this.title} is currently on loan, try again later`);        
    }
    returnItem(){                   //حدا استعارو وهلق بدو يرجعو
        this.isAvailable = true
        console.log(`The book ${this.title} has been returned to the library and is now available`);
    }
    
}
class Book extends LibraryItem{
    constructor({id , title , isbn ,author} ){
        super(id , title)
        this.author = author
        this.isbn = isbn
    }
    describe(){
        console.log(`           book id: ${this.id}
            name: ${this.title}
            author: ${this.author}
            isbn: ${this.isbn}
            is available: ${this.isAvailable}`);  
    }
}
class Member{
    #balance = 0;    //ميزانية العضو قديش معو مصاري
    constructor(balance , memberId){
        this.#balance = balance;
    }
    deposit(n){
        this.#balance += n;
        console.log(`now you have ${this.#balance}`);
    }
    getBalance(){
        console.log(`your balance is: ${this.#balance}`);
    }
}
class LibraryCatalog{       //الفهرس
    constructor(){
        this.books = [];
    }
    addItem(book){          //يستقبل كائن
        this.books.push(book)
        console.log(`Book has been added to array`);
    }
    static nextId(){
        return (Math.random()*100).toFixed(0);
    }
    
    registerLoan({ memberId, itemId }){
        const bookById = this.books.find(e => e.id == itemId) //بلاقيه ويرجع الكتاب
        if (bookById && bookById.isAvailable) {     //بدي تحقق من اذا وجد كتاب وبدي تنحقق اذا متوفر
            bookById.borrow();                      //ميثود الاستعارة ضمن كلاس الكتاب 
            console.log(`the member ${memberId} take book ${bookById.id} and the name of book ${bookById.title}`);
        }
        else
            console.log(`book or item is not available`);
    }
    snapshotStats(){
        let totalBooks = this.books.length;
        const availableBooks = this.books.filter(e => e.isAvailable == true).length;
        return {
            total : totalBooks,
            available : availableBooks
        } 
    }
}
const cat = new LibraryCatalog();
cat.addItem(new Book({ id: "b1", title: "Clean Code", isbn: "978-0132350884", author: "Martin" })); //ستطبع تم اضافة الكتاب
cat.addItem(new Book({ id: "b2", title: "JS", isbn: "978-0132351884", author: "ali" }));
// console.log(cat.books);
cat.registerLoan({ memberId: "m1", itemId: "b1" });  //borrow() سيطبع book Clean Code was successfully borrowed
const { total, available } = cat.snapshotStats();
console.log({ total, available });
const a = { total, available };
const {total:tot , available:avail} = a;            //destructuring تجريب
console.log(tot);
console.log(avail);





