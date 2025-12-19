var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
const { Controller, Post, Body, Get, Put, Param, UseGuards, UseInterceptors, UploadedFile, UsePipes } = require('@nestjs/common');
const { AuthService } = require('./auth.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
const { FileInterceptor } = require('@nestjs/platform-express');
const { ValidationPipe } = require('../../common/pipes/validation.pipe');
const { multerConfig } = require('../../config/multer.config'); // Assume config for upload
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async register(body, avatar) {
        return this.authService.register(Object.assign(Object.assign({}, body), { avatar }));
    }
    async login(body) {
        return this.authService.login(body);
    }
    async getProfile(req) {
        return req.user;
    }
    async updateProfile(req, body, avatar) {
        return this.authService.updateProfile(req.user.id, Object.assign(Object.assign({}, body), { avatar }));
    }
    async addProfile(req, body, avatar) {
        return this.authService.addProfile(req.user.id, Object.assign(Object.assign({}, body), { avatar }));
    }
    async switchProfile(req, id) {
        return this.authService.switchProfile(req.user.linkedId || req.user.id, id);
    }
    async getProfiles(req) {
        return this.authService.getProfiles(req.user.linkedId || req.user.id);
    }
    async yandexCallback({ code }) {
        return this.authService.yandexAuth(code);
    }
};
__decorate([
    Post('register'),
    UseInterceptors(FileInterceptor('avatar')),
    __param(0, Body()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    Post('login'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    Get('profile'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getProfile", null);
__decorate([
    Put('profile'),
    UseGuards(JwtGuard),
    UseInterceptors(FileInterceptor('avatar')),
    UsePipes(ValidationPipe),
    __param(0, Req()),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateProfile", null);
__decorate([
    Post('add-profile'),
    UseGuards(JwtGuard),
    UseInterceptors(FileInterceptor('avatar')),
    __param(0, Req()),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "addProfile", null);
__decorate([
    Post('switch/:id'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "switchProfile", null);
__decorate([
    Get('profiles'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getProfiles", null);
__decorate([
    Post('yandex-callback'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "yandexCallback", null);
AuthController = __decorate([
    Controller('auth'),
    __metadata("design:paramtypes", [Object])
], AuthController);
module.exports = { AuthController };
