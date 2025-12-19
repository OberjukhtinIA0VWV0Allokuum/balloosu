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
const { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } = require('@nestjs/common');
const { AdminService } = require('./admin.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
const { Roles } = require('../../common/decorators/roles.decorator');
// Assume RolesGuard implemented similarly to JwtGuard, checking req.user.id === 'admin_id_001'
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    async getStats() {
        return this.adminService.getStats();
    }
    async getAgents() {
        return this.adminService.getAgents();
    }
    async addAgent(body) {
        return this.adminService.addAgent(body);
    }
    async editAgent(id, body) {
        return this.adminService.editAgent(id, body);
    }
    async deleteAgent(id) {
        return this.adminService.deleteAgent(id);
    }
    // Similar for merch and features
    async getMerch() {
        return this.adminService.getMerch();
    }
    async addMerch(body) {
        return this.adminService.addMerch(body);
    }
    async editMerch(id, body) {
        return this.adminService.editMerch(id, body);
    }
    async deleteMerch(id) {
        return this.adminService.deleteMerch(id);
    }
    async getFeatures() {
        return this.adminService.getFeatures();
    }
    async addFeature(body) {
        return this.adminService.addFeature(body);
    }
    async editFeature(id, body) {
        return this.adminService.editFeature(id, body);
    }
    async deleteFeature(id) {
        return this.adminService.deleteFeature(id);
    }
    async updateFromGitHub() {
        return this.adminService.updateFromGitHub();
    }
};
__decorate([
    Get('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getStats", null);
__decorate([
    Get('agents'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getAgents", null);
__decorate([
    Post('agents'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "addAgent", null);
__decorate([
    Put('agents/:id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "editAgent", null);
__decorate([
    Delete('agents/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "deleteAgent", null);
__decorate([
    Get('merch'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getMerch", null);
__decorate([
    Post('merch'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "addMerch", null);
__decorate([
    Put('merch/:id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "editMerch", null);
__decorate([
    Delete('merch/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "deleteMerch", null);
__decorate([
    Get('features'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getFeatures", null);
__decorate([
    Post('features'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "addFeature", null);
__decorate([
    Put('features/:id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "editFeature", null);
__decorate([
    Delete('features/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "deleteFeature", null);
__decorate([
    Post('update-github'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "updateFromGitHub", null);
AdminController = __decorate([
    Controller('admin'),
    UseGuards(JwtGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [Object])
], AdminController);
module.exports = { AdminController };
