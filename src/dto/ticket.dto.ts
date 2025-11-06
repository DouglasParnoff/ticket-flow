import { Client } from "./client.dto";

export class Ticket {
    id: number;
    spotNumber: number;
    client: Client;

    constructor(id: number, spotNumber: number, client: Client) {
        this.id = id;
        this.spotNumber = spotNumber;
        this.client = client;
    }
}