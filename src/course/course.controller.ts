import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { CourseService } from '../course/course.service';
import { CreateCourseDto } from '../course/dto/create-course.dto';
import { CreateModuleDto } from '../course/dto/create-module.dto';
import { CreateLessonDto } from '../course/dto/create-lesson.dto';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('courses')
@UseGuards(JwtAuthGuard)
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  // XP, streak, and badge endpoints
  @Get('/me/xp')
  getMyXP(@Req() req) {
    return this.courseService.getUserXP(req.user.id);
  }

  @Get('/me/streak')
  getMyStreak(@Req() req) {
    return this.courseService.getUserStreak(req.user.id);
  }

  @Get('/me/badges')
  getMyBadges(@Req() req) {
    return this.courseService.getUserBadges(req.user.id);
  }

  // Course endpoints
  @Post()
  createCourse(@Req() req, @Body() dto: CreateCourseDto) {
    return this.courseService.createCourse(req.user.id, dto);
  }

  @Get()
  listCourses() {
    return this.courseService.listCourses();
  }

  @Get(':id')
  getCourse(@Param('id') id: string) {
    return this.courseService.getCourse(id);
  }

  // Module & Lesson endpoints
  @Post('/modules')
  createModule(@Body() dto: CreateModuleDto) {
    return this.courseService.createModule(dto);
  }

  @Post('/lessons')
  createLesson(@Body() dto: CreateLessonDto) {
    return this.courseService.createLesson(dto);
  }

  // Quiz endpoints
  @Post('/lessons/:id/quiz')
  addQuiz(@Param('id') lessonId: string, @Body() dto: CreateQuizDto) {
    return this.courseService.addQuiz(lessonId, dto);
  }

  @Get('/lessons/:id/quiz')
  getQuiz(@Param('id') lessonId: string) {
    return this.courseService.getQuiz(lessonId);
  }

  // Gamified/interactive endpoints
  @Post('/lessons/:id/attempt')
  attemptLesson(@Req() req, @Param('id') lessonId: string, @Body() dto: any) {
    return this.courseService.attemptLesson(req.user.id, lessonId, dto);
  }

  @Get('/lessons/:id/leaderboard')
  getLessonLeaderboard(@Param('id') lessonId: string) {
    return this.courseService.getLessonLeaderboard(lessonId);
  }
}
