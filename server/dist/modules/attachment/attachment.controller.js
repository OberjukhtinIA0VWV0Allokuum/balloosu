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
const { Controller, Post, Put, Param, Body, UseGuards } = require('@nestjs/common');
const { AttachmentService } = require('./attachment.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
let AttachmentController = class AttachmentController {
    constructor(attachmentService) {
        this.attachmentService = attachmentService;
    }
    async vote(messageId, { optionId }) {
        return this.attachmentService.vote(messageId, optionId);
    }
    async update(messageId, body) {
        return this.attachmentService.update(messageId, body);
    }
    // For templates (group only)
    async addTemplate(chatId, body) {
        return this.attachmentService.addTemplate(chatId, body);
    }
    async getTemplates(chatId) {
        return this.attachmentService.getTemplates(chatId);
    }
    async deleteTemplate(id) {
        return this.attachmentService.deleteTemplate(id);
    }
};
__decorate([
    Post('vote/:messageId'),
    __param(0, Param('messageId')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AttachmentController.prototype, "vote", null);
__decorate([
    Put('update/:messageId'),
    __param(0, Param('messageId')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AttachmentController.prototype, "update", null);
__decorate([
    Post('template/:chatId'),
    __param(0, Param('chatId')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AttachmentController.prototype, "addTemplate", null);
__decorate([
    Get('templates/:chatId'),
    __param(0, Param('chatId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentController.prototype, "getTemplates", null);
__decorate([
    Delete('template/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentController.prototype, "deleteTemplate", null);
AttachmentController = __decorate([
    Controller('attachment'),
    UseGuards(JwtGuard),
    __metadata("design:paramtypes", [Object])
], AttachmentController);
module.exports = { AttachmentController };
