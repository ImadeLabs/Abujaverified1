import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Lead } from '@prisma/client';

@Injectable()
export class LeadsService {
    constructor(private prisma: PrismaService) { }

    async create(data: { name: string; phone: string; message?: string; listingId?: string }): Promise<Lead> {
        return this.prisma.lead.create({ data });
    }

    async findAll(): Promise<Lead[]> {
        return this.prisma.lead.findMany({ include: { assignedAgent: true, listing: true } });
    }

    async assign(id: string, agentId: string): Promise<Lead> {
        return this.prisma.lead.update({
            where: { id },
            data: { assignedAgentId: agentId, status: 'ASSIGNED' },
        });
    }
}
