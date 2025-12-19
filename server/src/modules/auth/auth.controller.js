const { Controller, Post, Body, Get, Put, Param, UseGuards, UseInterceptors, UploadedFile, UsePipes } = require('@nestjs/common');
const { AuthService } = require('./auth.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
const { FileInterceptor } = require('@nestjs/platform-express');
const { ValidationPipe } = require('../../common/pipes/validation.pipe');
const { multerConfig } = require('../../config/multer.config'); // Assume config for upload

@Controller('auth')
class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  @Post('register')
  @UseInterceptors(FileInterceptor('avatar'))
  async register(@Body() body, @UploadedFile() avatar) {
    return this.authService.register({ ...body, avatar });
  }

  @Post('login')
  async login(@Body() body) {
    return this.authService.login(body);
  }

  @Get('profile')
  @UseGuards(JwtGuard)
  async getProfile(@Req() req) {
    return req.user;
  }

  @Put('profile')
  @UseGuards(JwtGuard)
  @UseInterceptors(FileInterceptor('avatar'))
  @UsePipes(ValidationPipe)
  async updateProfile(@Req() req, @Body() body, @UploadedFile() avatar) {
    return this.authService.updateProfile(req.user.id, { ...body, avatar });
  }

  @Post('add-profile')
  @UseGuards(JwtGuard)
  @UseInterceptors(FileInterceptor('avatar'))
  async addProfile(@Req() req, @Body() body, @UploadedFile() avatar) {
    return this.authService.addProfile(req.user.id, { ...body, avatar });
  }

  @Post('switch/:id')
  @UseGuards(JwtGuard)
  async switchProfile(@Req() req, @Param('id') id) {
    return this.authService.switchProfile(req.user.linkedId || req.user.id, id);
  }

  @Get('profiles')
  @UseGuards(JwtGuard)
  async getProfiles(@Req() req) {
    return this.authService.getProfiles(req.user.linkedId || req.user.id);
  }

  @Post('yandex-callback')
  async yandexCallback(@Body() { code }) {
    return this.authService.yandexAuth(code);
  }
}

module.exports = { AuthController };