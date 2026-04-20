import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { createHash } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MediaService {
    private uploadDir = path.join(process.cwd(), 'uploads');

    constructor(
        private prisma: PrismaService,
        private configService: ConfigService,
    ) {
        if (!fs.existsSync(this.uploadDir)) {
            fs.mkdirSync(this.uploadDir, { recursive: true });
        }
    }

    async processMedia(url: string, mimeType: string, caption: string, whatsappMessageId: string) {
        // 1. Download media (Stub for now: assuming url is local or mocking it)
        // In real app: const buffer = await fetch(url).then(res => res.buffer());
        const buffer = Buffer.from(`mock-content-${url}`); // Mock content for MVP

        // 2. Compute SHA256
        const hash = createHash('sha256').update(buffer).digest('hex');

        // 3. Check for duplicate
        const existing = await this.prisma.mediaAsset.findUnique({
            where: { sha256: hash },
        });

        if (existing) {
            console.log('Duplicate media found:', hash);
            return existing; // Or handle as re-post
        }

        // 4. Save to disk
        const fileName = `${hash}.${mimeType.split('/')[1] || 'bin'}`;
        const filePath = path.join(this.uploadDir, fileName);
        fs.writeFileSync(filePath, buffer);

        // 5. Create MediaAsset
        const mediaAsset = await this.prisma.mediaAsset.create({
            data: {
                sha256: hash,
                mimeType,
                size: buffer.length,
                storagePath: filePath,
                caption,
                whatsappMessageId,
            },
        });

        // 6. Auto-create Draft Listing
        await this.createDraftListing(mediaAsset);

        return mediaAsset;
    }

    private async createDraftListing(mediaAsset: any) {
        // Check if we can bundle with recent listing? For now, 1 media = 1 listing or manual merge later.
        // Creating new draft for every media for simplicity, Admin merges.

        // Deterministic Title placeholder
        const title = mediaAsset.caption ? mediaAsset.caption.substring(0, 50) : 'New WhatsApp Listing';

        await this.prisma.listing.create({
            data: {
                code: `DRAFT-${mediaAsset.id.substring(0, 8).toUpperCase()}`,
                title: title,
                description: mediaAsset.caption,
                price: 0, // Admin to set
                type: 'SALE', // Default
                status: 'DRAFT',
                media: {
                    create: {
                        mediaAssetId: mediaAsset.id,
                        order: 0,
                    },
                },
            },
        });
    }
}
