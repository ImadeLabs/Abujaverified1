import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('leads')
export class LeadsController {
    constructor(private leadsService: LeadsService) { }

    @Post()
    create(@Body() body: any) {
        return this.leadsService.create(body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    findAll() {
        return this.leadsService.findAll();
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch(':id/assign')
    assign(@Param('id') id: string, @Body('agentId') agentId: string) {
        return this.leadsService.assign(id, agentId);
    }
}
