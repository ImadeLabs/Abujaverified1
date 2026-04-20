import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AgentsService } from './agents.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('agents')
export class AgentsController {
    constructor(private agentsService: AgentsService) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() body: { code: string; name: string }) {
        return this.agentsService.create(body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    findAll() {
        return this.agentsService.findAll();
    }
}
