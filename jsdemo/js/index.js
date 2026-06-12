class User {
    #login;
    #password;

    constructor(login, password) {
        this.#login = login;
        this.#password = password;
    }

    get login() {
        return this.#login;
    }

    testPassword(password) {
        return this.#password === password;
    }
    display() {
        console.log(this.#login);
    }
}

class Admin extends User {
    #role;

    constructor(login, password, role) {
        super(login, password);
        this.#role = role;
    }

    get role() {
        return this.#role;
    }
}

const user = new User('admin', '123456');

let panelParams = {
    title: 'Title',
    height: 200,
    age: 30
};

let { title, height } = panelParams;

let [id, itemTitle, count, price] = [1, 'title', 10, 10.5];

let x = 1;
let y = 2;
[x, y] = [y, x];

function func2(a, b, c) {
    console.log(`func2 values: ${a}, ${b}, ${c}`);
}

let arr2 = [1, 2, 3]; 
func2(...arr2);

const admin = new Admin('super_admin', 'qwerty', 'all');
console.log(`Admin login: ${admin.login}, Role: ${admin.role}`);
