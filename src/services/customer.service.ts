import { Injectable } from '@nestjs/common';

import { Customer } from '../dto/customer.dto';

@Injectable()
export class CustomerService { 
    getUserById(id: number) {
        return new Customer(id, 'John Doe', 'john.doe@example.com', Date.now().toString());
    }
}