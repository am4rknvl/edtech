import { Injectable, NotFoundException, ForbiddenException } from "@nestjs/common"
import type { PrismaService } from "../prisma/prisma.service"
import type { RedisService } from "../redis/redis.service"
import type { CreateTeacherProfileDto, UpdateTeacherProfileDto } from "./dto"

@Injectable()
export class TeacherService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async createProfile(userId: string, dto: CreateTeacherProfileDto) {
    // Check if user exists and is a teacher
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { teacherProfile: true },
    })

    if (!user) {
      throw new NotFoundException("User not found")
    }

    if (user.role !== "TEACHER") {
      throw new ForbiddenException("Only teachers can create teacher profiles")
    }

    if (user.teacherProfile) {
      throw new ForbiddenException("Teacher profile already exists")
    }

    const profile = await this.prisma.teacherProfile.create({
      data: {
        userId,
        ...dto,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    })

    // Clear cache
    await this.redis.del("teachers:list")

    return profile
  }

  async getMyProfile(userId: string) {
    const profile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    })

    if (!profile) {
      throw new NotFoundException("Teacher profile not found")
    }

    return profile
  }

  async getAllTeachers() {
    // Check cache first
    const cached = await this.redis.get("teachers:list")
    if (cached) {
      return JSON.parse(cached)
    }

    const teachers = await this.prisma.teacherProfile.findMany({
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        reputationScore: "desc",
      },
    })

    // Cache for 30 seconds
    await this.redis.set("teachers:list", JSON.stringify(teachers), 30)

    return teachers
  }

  async updateProfile(userId: string, dto: UpdateTeacherProfileDto) {
    const existingProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    })

    if (!existingProfile) {
      throw new NotFoundException("Teacher profile not found")
    }

    const updatedProfile = await this.prisma.teacherProfile.update({
      where: { userId },
      data: dto,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    })

    // Clear cache
    await this.redis.del("teachers:list")

    return updatedProfile
  }
}
