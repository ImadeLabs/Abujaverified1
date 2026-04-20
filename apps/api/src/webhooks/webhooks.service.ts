import { Injectable } from '@nestjs/common';
import { MediaService } from '../media/media.service';

@Injectable()
export class WebhooksService {
    constructor(private mediaService: MediaService) { }

    async processPayload(body: any) {
        // Parse WA Cloud API payload
        try {
            const entry = body.entry?.[0];
            const changes = entry?.changes?.[0];
            const value = changes?.value;
            const messages = value?.messages;

            if (!messages) return;

            for (const msg of messages) {
                if (msg.type === 'image' || msg.type === 'video') {
                    const mediaId = msg.image?.id || msg.video?.id;
                    const caption = msg.image?.caption || msg.video?.caption || '';
                    const mimeType = msg.image?.mime_type || msg.video?.mime_type || 'image/jpeg';

                    // In real env, use metadata.phone_number_id and mediaId to fetch URL
                    // Mocking URL for now
                    const mockUrl = `https://lookaside.fbsbx.com/whatsapp_business/attachments/?mid=${mediaId}`;

                    await this.mediaService.processMedia(mockUrl, mimeType, caption, msg.id);
                }
            }
        } catch (e) {
            console.error('Error processing webhook:', e);
        }
    }
}
