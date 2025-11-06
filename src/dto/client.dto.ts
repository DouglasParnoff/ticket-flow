export class Client {
    id: number;
    name: string;
    email: string;
    documentNumber: string;

    constructor(id: number, name: string, email: string, documentNumber: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.documentNumber = documentNumber;
    }
}