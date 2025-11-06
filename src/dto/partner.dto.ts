export class Partner {
    id: number;
    name: string;
    email: string;
    registrationNumber: string;

    constructor(id: number, name: string, email: string, registrationNumber: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.registrationNumber = registrationNumber;
    }
}