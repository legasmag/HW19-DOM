class Participant {
    #name;
    #team;
    constructor(name, team, interests) {
        if (!isValidString(name)) {
            this.#name = null;
        } else {
            this.#name = name;
        }
        if (!isValidString(team)) {
            this.#team = null;
        } else {
            this.#team = team;
        }
        if (!isValidArray(interests)) {
            this.interests = null;
        } else {
            this.interests = interests;
        }
    } 
  
    isValid() {
        return isValidString(this.#name) 
        && isValidString(this.#team)
        && isValidArray(this.interests);
    }

    get name() {
        return this.#name;
    }

    get team() {
        return this.#team;
    }
    
    getInfo() {
        if (!this.isValid()) {
            return false;
        }
        return `Name: ${this.#name}, team: ${this.#team}, interests: ${this.interests}`;
    }

    
}

function isValidString(str) {
        return typeof str === "string" && str.trim() !== "";
    }

function isValidArray(arr) {
        return Array.isArray(arr) && arr.length > 0 && arr.every(item => isValidString(item));
    }

function printParticipant({name, team, interests}) {
    if (!isValidString(name) || !isValidString(team) || !isValidArray(interests)) {
        return false;
    }
    let [firstInterest, ...rest] = interests;
    return `Name: ${name}, team: ${team}, first interest: ${firstInterest}, rest interests: ${rest}`;
}

const part1 = new Participant("Jack Reed", "Cowboys", ["knitting", "shooting", "beer brewing"]);
const part2 = new Participant(123, "Stars", ["drinking", "smuggling"]);

console.log(part1.getInfo());
console.log(printParticipant(part1));
console.log(part2.getInfo());
console.log(printParticipant(part2));



