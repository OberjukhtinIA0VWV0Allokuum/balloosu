const { SubscribeMessage, WebSocketGateway, WebSocketServer } = require('@nestjs/websockets');
const { Server } = require('socket.io');
const { UseGuards } = require('@nestjs/common');
const { JwtGuard } = require('./common/guards/jwt.guard');

@WebSocketGateway()
class SocketGateway {
  @WebSocketServer() server: Server;

  @UseGuards(JwtGuard)
  @SubscribeMessage('message')
  handleMessage(client, payload) {
    // Save to DB, then broadcast
    this.server.to(payload.chatId).emit('message', payload);
  }

  @UseGuards(JwtGuard)
  @SubscribeMessage('signal')
  handleSignal(client, payload) {
    // For WebRTC signaling
    this.server.to(payload.chatId).emit('signal', payload);
  }
}

module.exports = { SocketGateway };