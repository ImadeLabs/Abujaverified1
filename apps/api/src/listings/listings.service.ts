import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Listing, Prisma } from '@prisma/client';

@Injectable()
export class ListingsService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.ListingCreateInput): Promise<Listing> {
        return this.prisma.listing.create({ data });
    }

    async findAllPublic(filters: any): Promise<Listing[]> {
        return this.prisma.listing.findMany({
            where: {
                status: 'LIVE',
                // Add filters logic
            },
            include: { media: { include: { mediaAsset: true } } },
        });
    }

    async findAllAdmin(): Promise<Listing[]> {
        return this.prisma.listing.findMany({
            include: { media: { include: { mediaAsset: true } } },
        });
    }

    async findOne(code: string): Promise<Listing | null> {
        return this.prisma.listing.findUnique({
            where: { code },
            include: { media: { include: { mediaAsset: true } } },
        });
    }

    async updateStatus(id: string, status: 'LIVE' | 'ARCHIVED' | 'DRAFT') {
        return this.prisma.listing.update({
            where: { id },
            data: { status },
        });
    }
}
