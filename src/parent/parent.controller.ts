import { Controller, Get, Param, Req, UseGuards } from '@nestjs/common';
import { ParentService } from '../parent/parent.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('parents')
@UseGuards(JwtAuthGuard)
export class ParentController {
  constructor(private readonly parentService: ParentService) {}

  @Get('me')
  getProfile(@Req() req) {
    return this.parentService.getProfile(req.user.id);
  }

  @Get('me/children')
  getChildren(@Req() req) {
    return this.parentService.getChildren(req.user.id);
  }

  @Get('me/children/:id/progress')
  getChildProgress(@Req() req, @Param('id') childId: string) {
    return this.parentService.getChildProgress(req.user.id, childId);
  }
}
