import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCourseDto } from '../course/dto/create-course.dto';
import { CreateModuleDto } from '../course/dto/create-module.dto';
import { CreateLessonDto } from '../course/dto/create-lesson.dto';
import { CreateQuizDto } from '../course/dto/create-quiz.dto';

@Injectable()
export class CourseService {
  constructor(private readonly prisma: PrismaService) {}

  async createCourse(teacherUserId: string, dto: CreateCourseDto) {
    // Find teacher profile
    const teacher = await this.prisma.teacherProfile.findUnique({ where: { userId: teacherUserId } });
    if (!teacher) throw new ForbiddenException('Not a teacher');
    return this.prisma.course.create({
      data: {
        title: dto.title,
        description: dto.description,
        visibility: dto.visibility,
        teacherId: teacher.id,
      },
    });
  }

  async listCourses() {
    return this.prisma.course.findMany({
      include: { teacher: { include: { user: true } } },
    });
  }

  async getCourse(id: string) {
    return this.prisma.course.findUnique({
      where: { id },
      include: {
        modules: {
          include: {
            lessons: true,
          },
        },
        teacher: { include: { user: true } },
      },
    });
  }

  async createModule(dto: CreateModuleDto) {
    return this.prisma.module.create({
      data: {
        courseId: dto.courseId,
        title: dto.title,
        order: dto.order,
      },
    });
  }

  async createLesson(dto: CreateLessonDto) {
    return this.prisma.lesson.create({
      data: {
        moduleId: dto.moduleId,
        title: dto.title,
        content: dto.content,
        order: dto.order,
        lessonType: dto.lessonType,
      },
    });
  }

  async addQuiz(lessonId: string, dto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        lessonId,
        questions: dto.questions,
        answers: dto.answers,
        maxScore: dto.maxScore,
      },
    });
  }

  async getQuiz(lessonId: string) {
    return this.prisma.quiz.findUnique({ where: { lessonId } });
  }
  // Gamified/interactive logic
  async attemptLesson(userId: string, lessonId: string, dto: any) {
    // Find lesson and type
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { quiz: true, puzzle: true },
    });
    if (!lesson) throw new NotFoundException('Lesson not found');

    // Example: quiz scoring
    let score = 0;
    let maxScore = 0;
    let feedback = '';
    if (lesson.lessonType === 'quiz' && lesson.quiz) {
      // Simple scoring: compare answers
      const correct = lesson.quiz.answers;
      const userAnswers = dto.answers;
      maxScore = lesson.quiz.maxScore;
      // Assume both are arrays of answers
      let correctCount = 0;
      if (Array.isArray(correct) && Array.isArray(userAnswers)) {
        correctCount = correct.filter((ans, i) => ans === userAnswers[i]).length;
      }
      score = Math.round((correctCount / correct.length) * maxScore);
      feedback = score === maxScore ? 'Perfect! 🎉' : score > 0 ? 'Good try! Keep going!' : 'Try again!';
    }
    // TODO: Add puzzle, video, text, etc. logic

    // Save attempt and update XP, streak, badges (pseudo-logic)
    // In production, persist to DB or Redis
    // Example: XP = score, streak +1 if score > 0, badge if perfect
    let xp = score;
    let streak = 1;
    let badges = [];
    if (score === maxScore && maxScore > 0) {
      badges.push('Perfect Score');
    }
    // TODO: Load and update real user progress, streak, badges
    return {
      lessonId,
      userId,
      score,
      maxScore,
      feedback,
      xp,
      streak,
      badges,
      attemptTime: new Date(),
    };
  }

  // XP, streak, and badge logic (stubbed)
  async getUserXP(userId: string) {
    // TODO: Load from DB or Redis
    return { userId, xp: 1234 };
  }

  async getUserStreak(userId: string) {
    // TODO: Load from DB or Redis
    return { userId, streak: 7 };
  }

  async getUserBadges(userId: string) {
    // TODO: Load from DB or Redis
    return { userId, badges: ['Perfect Score', 'Quiz Master', 'Streak 7 Days'] };
  }

  async getLessonLeaderboard(lessonId: string) {
    // TODO: Implement leaderboard logic (e.g., from DB or Redis)
    // For demo, return static data
    return [
      { user: 'Alice', score: 10 },
      { user: 'Bob', score: 8 },
      { user: 'Charlie', score: 6 },
    ];
  }
}
