import { Module } from '@nestjs/common';
import { ParentService } from '../parent/parent.service';
import { ParentController } from '../parent/parent.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ParentController],
  providers: [ParentService],
  exports: [ParentService],
})
export class ParentModule {}
