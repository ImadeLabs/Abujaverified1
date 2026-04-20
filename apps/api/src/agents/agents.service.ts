import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Agent } from '@prisma/client';

@Injectable()
export class AgentsService {
    constructor(private prisma: PrismaService) { }

    async create(data: { code: string; name: string }): Promise<Agent> {
        return this.prisma.agent.create({ data });
    }

    async findAll(): Promise<Agent[]> {
        return this.prisma.agent.findMany();
    }

    async findOne(id: string): Promise<Agent | null> {
        return this.prisma.agent.findUnique({ where: { id } });
    }
}
