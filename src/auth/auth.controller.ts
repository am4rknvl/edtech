import { Controller, Post, Get, UseGuards } from "@nestjs/common"
import type { AuthService } from "./auth.service"
import type { SignUpDto, SignInDto } from "./dto"
import { JwtAuthGuard } from "./guards/jwt-auth.guard"

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("signup")
  async signUp(dto: SignUpDto) {
    return this.authService.signUp(dto)
  }

  @Post("signin")
  async signIn(dto: SignInDto) {
    return this.authService.signIn(dto)
  }

  @UseGuards(JwtAuthGuard)
  @Get("me")
  async getCurrentUser(req) {
    return this.authService.getCurrentUser(req.user.sub)
  }
}
