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
const { Controller, Post, Get, Delete, Param, Body, UseGuards, Req } = require('@nestjs/common');
const { InvitesService } = require('./invites.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
let InvitesController = class InvitesController {
    constructor(invitesService) {
        this.invitesService = invitesService;
    }
    async generateGroupInvite(req, chatId, { role }) {
        return this.invitesService.generateGroupInvite(req.user.id, chatId, role);
    }
    async generateBallooInvite(req, { groups, roles }) {
        return this.invitesService.generateBallooInvite(req.user.id, groups, roles);
    }
    async join(req, { code }) {
        return this.invitesService.join(req.user.id, code);
    }
    async getMyInvites(req) {
        return this.invitesService.getMyInvites(req.user.id);
    }
    async deleteInvite(req, id) {
        return this.invitesService.deleteInvite(req.user.id, id);
    }
};
__decorate([
    Post('group/:chatId'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __param(1, Param('chatId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], InvitesController.prototype, "generateGroupInvite", null);
__decorate([
    Post('balloo'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], InvitesController.prototype, "generateBallooInvite", null);
__decorate([
    Post('join'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], InvitesController.prototype, "join", null);
__decorate([
    Get('my'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InvitesController.prototype, "getMyInvites", null);
__decorate([
    Delete(':id'),
    UseGuards(JwtGuard),
    __param(0, Req()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], InvitesController.prototype, "deleteInvite", null);
InvitesController = __decorate([
    Controller('invites'),
    __metadata("design:paramtypes", [Object])
], InvitesController);
module.exports = { InvitesController };
