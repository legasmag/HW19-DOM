class RegistrationDesk {
    #entries = new Map();
    #events = new Set();

    addEntry(part) {
        if (!(part instanceof Participant1)) {
            return false;
        }
        if (!part.isValid()) {
            return false;
        }
        const {id, event} = part;
        if (this.#entries.has(id)) {
            return false;
        }
        this.#entries.set(id, part);
        const normalizedEvent = event.trim().toLowerCase();
        if (![...this.#events].some(currentEvent => currentEvent.trim().toLowerCase() === normalizedEvent)) {
            this.#events.add(event);
        }      
        renderElements();  
        return true;
    }

    removeEntry(id) {
        if (!isValidNumber(id)) {
            return false;
        }
        if (!this.#entries.has(id)) {
            return false;
        }
        this.#entries.delete(id);
        const remainingEntriesEvents = new Set([...this.#entries.values()].map(entry => entry.event));
        this.#events = remainingEntriesEvents;
        renderElements();
        return true;
    }

    getInfo() {
        const entriesCopy = [...this.#entries.values()];
        const eventsCopy = [...this.#events];
        return {
            entries: entriesCopy,
            events: eventsCopy,
        };
    }    
}

class Participant1 {
    constructor(id, name, event) {
        Object.defineProperty(this, "id", {
            value: id,
            writable: false,
            enumerable: true,
        }); 
        this.name = name;
        this.event = event;
    }
    
    isValid() {
        return isValidNumber(this.id) 
        && this.isValidString(this.name)
        && this.isValidString(this.event);
    }

    isValidString(str) {
        return typeof str === "string" && str.trim() !== "";

    }    
}

function addParticipant(e) {
        e.preventDefault();

        const userIdInput = document.querySelector("#userID");
        const userId = Number(userIdInput.value);
        
        const userNameInput = document.querySelector("#username");
        const userName = userNameInput.value;
        
        const eventInput = document.querySelector("#event");
        const event = eventInput.value;
        
        const part = new Participant1(userId, userName, event);
        console.log(desk.addEntry(part));      
        console.log(desk.getInfo());
         
}

function removeParticipant() {
    const idInput = document.querySelector("#deleteByID");
    const id = Number(idInput.value);
    desk.removeEntry(id);
}

function renderElements() {       
    const {entries, events} = desk.getInfo();
    const entryList = document.querySelector("#EntryList"); 
    entryList.textContent = "";
    for (const entry of entries) {
        const li = document.createElement("li");
        li.textContent = `${entry.id}. ${entry.name} — ${entry.event}`;
        entryList.append(li);
    }

    const eventList = document.querySelector("#EventList");
    eventList.textContent = "";
    for (const event of events) {
        const li = document.createElement("li");
        li.textContent = event;
        eventList.append(li);
    }
}

function isValidNumber(num) {
    return Number.isInteger(num) && num > 0;
}

const desk = new RegistrationDesk();

const form = document.querySelector("form");
form.addEventListener("submit", addParticipant);

const deleteBtn = document.querySelector("#delete");
deleteBtn.addEventListener("click", removeParticipant);
