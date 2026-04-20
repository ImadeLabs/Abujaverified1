import { Controller, Get, Post, Query, Body, Res, HttpStatus, ForbiddenException } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { Response } from 'express';

@Controller('webhooks')
export class WebhooksController {
    constructor(private readonly webhooksService: WebhooksService) { }

    @Get('whatsapp')
    verifyWebhook(
        @Query('hub.mode') mode: string,
        @Query('hub.verify_token') token: string,
        @Query('hub.challenge') challenge: string,
        @Res() res: Response,
    ) {
        if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
            console.log('Webhook verified!');
            return res.status(HttpStatus.OK).send(challenge);
        }
        throw new ForbiddenException();
    }

    @Post('whatsapp')
    async handleIncoming(@Body() body: any) {
        console.log('Webhook Received:', JSON.stringify(body, null, 2));
        await this.webhooksService.processPayload(body);
        return { status: 'success' };
    }
}
