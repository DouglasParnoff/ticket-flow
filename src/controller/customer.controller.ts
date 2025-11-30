import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

import { Customer } from '../dto/customer.dto';
import { CustomerService } from '../services/customer.service';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerService: CustomerService) {}
  @Get('/:id')
  getCustomerById(@Param('id', ParseIntPipe) id: number): Customer {
    return this.customerService.getUserById(id);
  }
}
