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
const { Controller, Post, UseGuards, UseInterceptors, UploadedFile, Body, Req } = require('@nestjs/common');
const { UploadService } = require('./upload.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
const { FileInterceptor } = require('@nestjs/platform-express');
const { diskStorage } = require('multer');
const storage = diskStorage({
    destination: './uploads',
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
let UploadController = class UploadController {
    constructor(uploadService) {
        this.uploadService = uploadService;
    }
    async uploadPhoto(req, file) {
        return this.uploadService.upload(req.user.id, file, 'photo');
    }
    async uploadDocument(req, file) {
        return this.uploadService.upload(req.user.id, file, 'document');
    }
    async uploadAudio(req, file) {
        return this.uploadService.upload(req.user.id, file, 'audio');
    }
    async uploadFile(req, file) {
        return this.uploadService.upload(req.user.id, file, 'file');
    }
    async uploadCallRecord(req, file) {
        return this.uploadService.upload(req.user.id, file, 'call-record');
    }
};
__decorate([
    Post('photo'),
    UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
            if (!file.mimetype.startsWith('image/'))
                return cb(new Error('Invalid MIME'), false);
            cb(null, true);
        } })),
    __param(0, Req()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadPhoto", null);
__decorate([
    Post('document'),
    UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
            if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.mimetype))
                return cb(new Error('Invalid MIME'), false);
            cb(null, true);
        } })),
    __param(0, Req()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadDocument", null);
__decorate([
    Post('audio'),
    UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
            if (!file.mimetype.startsWith('audio/'))
                return cb(new Error('Invalid MIME'), false);
            cb(null, true);
        } })),
    __param(0, Req()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadAudio", null);
__decorate([
    Post('file'),
    UseInterceptors(FileInterceptor('file', { storage })),
    __param(0, Req()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadFile", null);
__decorate([
    Post('call-record'),
    UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
            if (!file.mimetype.startsWith('audio/'))
                return cb(new Error('Invalid MIME'), false);
            cb(null, true);
        } })),
    __param(0, Req()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadCallRecord", null);
UploadController = __decorate([
    Controller('upload'),
    UseGuards(JwtGuard),
    __metadata("design:paramtypes", [Object])
], UploadController);
module.exports = { UploadController };
