import { Controller, Post, Get, Body, UseGuards, Request, Put } from "@nestjs/common"
import type { TeacherService } from "./teacher.service"
import type { CreateTeacherProfileDto, UpdateTeacherProfileDto } from "./dto"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"

@Controller("teachers")
export class TeacherController {
  constructor(private teacherService: TeacherService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createProfile(@Body() dto: CreateTeacherProfileDto, @Request() req) {
    return this.teacherService.createProfile(req.user.sub, dto)
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyProfile(@Request() req) {
    return this.teacherService.getMyProfile(req.user.sub);
  }

  @Get()
  async getAllTeachers() {
    return this.teacherService.getAllTeachers()
  }

  @UseGuards(JwtAuthGuard)
  @Put("me")
  async updateProfile(@Body() dto: UpdateTeacherProfileDto, @Request() req) {
    return this.teacherService.updateProfile(req.user.sub, dto)
  }
}
