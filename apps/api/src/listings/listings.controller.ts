import { Controller, Get, Post, Body, Param, Patch, UseGuards, Query } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('listings')
export class ListingsController {
    constructor(private listingsService: ListingsService) { }

    @Get()
    findAllPublic(@Query() query: any) {
        return this.listingsService.findAllPublic(query);
    }

    @Get(':code')
    findOne(@Param('code') code: string) {
        return this.listingsService.findOne(code);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('admin/all')
    findAllAdmin() {
        return this.listingsService.findAllAdmin();
    }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() body: any) {
        return this.listingsService.create(body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: 'LIVE' | 'ARCHIVED' | 'DRAFT') {
        return this.listingsService.updateStatus(id, status);
    }
}
