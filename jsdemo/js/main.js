let arr = [
    {
        "name": "Danylo",
        "age": 20,
        "title": "Студент, який ці зміни і вніс."
    },
    {
        "name": "Serhii",
        "age": 19,
        "title": "Викладач."
    },

];

class UserPanels {
    #userArray;
    #stateArray;
    constructor(userArray) {
        this.#userArray = userArray;
        this.initializeStateArray();
        this.#build();
    }
    initializeStateArray() {
        this.#stateArray = new Array(this.#userArray.length);
        for(let i = 0; i < this.#stateArray.length; i++) {
            this.#stateArray[i] = 0; // 0 = no highlight, 1 = green, 2 = red
        }
    }
    saveState() {
        localStorage.setItem('panels-state', JSON.stringify(this.#stateArray));
    }
    loadState() {
        if (localStorage.getItem('panels-state')) {
            try {
                this.#stateArray = JSON.parse(localStorage.getItem('panels-state'));
            }
            catch (exception) {
                this.initializeStateArray();
                this.saveState();
            }
        }
    }
    #build() {
        this.loadState();
        let containerTag = document.createElement('div');
        for (let i = 0; i < this.#userArray.length; i++) {
            let divTag = document.createElement('div');
            divTag.classList.add('user');
            divTag.dataset['id'] = i.toString();
            if (this.#stateArray[i] === 1)
                divTag.classList.add('selected-green');
            else if (this.#stateArray[i] === 2)
                divTag.classList.add('selected-red');
            for (let field in this.#userArray[i]) {
                let val = this.#userArray[i][field];
                let divField = document.createElement('div');
                divField.classList.add(field);
                divField.innerHTML = val;
                divTag.appendChild(divField);
            }
            containerTag.appendChild(divTag);
        }
        document.body.appendChild(containerTag);
        document.documentElement.addEventListener('click',
            (event) => {
                let tag = event.target;
                tag = tag.closest('.user');
                if (tag?.classList.contains('user')) {
                    let id = tag.dataset['id'];
                    // Cycle through states: 0 -> 1 (green) -> 2 (red) -> 0 (clear)
                    this.#stateArray[id] = (this.#stateArray[id] + 1) % 3;
                    this.saveState();
                    // Remove all highlight classes
                    tag.classList.remove('selected-green', 'selected-red');
                    // Add appropriate class based on new state
                    if (this.#stateArray[id] === 1)
                        tag.classList.add('selected-green');
                    else if (this.#stateArray[id] === 2)
                        tag.classList.add('selected-red');
                }
            });
    }
}
let userPanels = new UserPanels(arr);
