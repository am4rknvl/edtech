import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ParentService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const parent = await this.prisma.parentProfile.findUnique({
      where: { userId },
      include: { children: true },
    });
    if (!parent) throw new NotFoundException('Parent profile not found');
    return parent;
  }

  async getChildren(userId: string) {
    const parent = await this.prisma.parentProfile.findUnique({
      where: { userId },
      include: { children: true },
    });
    if (!parent) throw new NotFoundException('Parent profile not found');
    return parent.children;
  }

  async getChildProgress(parentUserId: string, childId: string) {
    // Check parent-child relationship
    const parent = await this.prisma.parentProfile.findUnique({
      where: { userId: parentUserId },
      include: { children: true },
    });
    if (!parent) throw new NotFoundException('Parent profile not found');
    const child = parent.children.find((c) => c.id === childId);
    if (!child) throw new ForbiddenException('Not your child');
    // Return progress
    return this.prisma.studentProfile.findUnique({
      where: { id: childId },
      select: { progress: true, hybridGrades: true },
    });
  }
}
