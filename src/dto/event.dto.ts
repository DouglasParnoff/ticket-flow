import { Partner } from "./partner.dto";

export class Event {
    id: number;
    title: string
    date: Date;
    totalSpots: number;
    partner: Partner;

    constructor(id: number, title: string, date: Date, totalSpots: number, partner: Partner) {
        this.id = id;
        this.title = title;
        this.date = date;
        this.totalSpots = totalSpots;
        this.partner = partner;
    }
}