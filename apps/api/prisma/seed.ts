import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    // 1. Create Organization
    const org = await prisma.organization.create({
        data: {
            name: 'AbujaVerified',
        },
    });

    console.log('Created Organization:', org.name);

    // 2. Create Admin User
    const password = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@abujaverified.com' },
        update: {},
        create: {
            email: 'admin@abujaverified.com',
            password,
            role: 'ADMIN',
            organizationId: org.id,
        },
    });

    console.log('Created Admin:', admin.email);

    // 3. Create Agents
    const agents = [];
    for (let i = 1; i <= 8; i++) {
        const code = `ABV0${i}`;
        const agent = await prisma.agent.upsert({
            where: { code },
            update: {},
            create: {
                code,
                name: `Agent ${i}`,
            },
        });
        agents.push(agent);
    }

    console.log(`Created ${agents.length} Agents (ABV01..ABV08)`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
