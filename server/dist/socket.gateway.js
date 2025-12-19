var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
const { SubscribeMessage, WebSocketGateway, WebSocketServer } = require('@nestjs/websockets');
const { Server } = require('socket.io');
const { UseGuards } = require('@nestjs/common');
const { JwtGuard } = require('./common/guards/jwt.guard');
let SocketGateway = class SocketGateway {
    handleMessage(client, payload) {
        // Save to DB, then broadcast
        this.server.to(payload.chatId).emit('message', payload);
    }
    handleSignal(client, payload) {
        // For WebRTC signaling
        this.server.to(payload.chatId).emit('signal', payload);
    }
};
__decorate([
    WebSocketServer(),
    __metadata("design:type", Server)
], SocketGateway.prototype, "server", void 0);
__decorate([
    UseGuards(JwtGuard),
    SubscribeMessage('message'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SocketGateway.prototype, "handleMessage", null);
__decorate([
    UseGuards(JwtGuard),
    SubscribeMessage('signal'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SocketGateway.prototype, "handleSignal", null);
SocketGateway = __decorate([
    WebSocketGateway()
], SocketGateway);
module.exports = { SocketGateway };
