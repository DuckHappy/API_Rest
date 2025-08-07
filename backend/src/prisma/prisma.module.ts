import { Module } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.services";

@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})

export class PrismaModule{}