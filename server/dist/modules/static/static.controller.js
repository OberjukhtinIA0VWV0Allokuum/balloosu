var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
const { Controller, Get } = require('@nestjs/common');
const { StaticService } = require('./static.service');
let StaticController = class StaticController {
    constructor(staticService) {
        this.staticService = staticService;
    }
    async getFeatures() {
        return this.staticService.getFeatures();
    }
    async getMerch() {
        return this.staticService.getMerch();
    }
    // For static pages content if needed, e.g.
    async getRules() {
        return this.staticService.getStaticContent('rules');
    }
};
__decorate([
    Get('features'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StaticController.prototype, "getFeatures", null);
__decorate([
    Get('merch'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StaticController.prototype, "getMerch", null);
__decorate([
    Get('rules'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StaticController.prototype, "getRules", null);
StaticController = __decorate([
    Controller('static'),
    __metadata("design:paramtypes", [Object])
], StaticController);
module.exports = { StaticController };
