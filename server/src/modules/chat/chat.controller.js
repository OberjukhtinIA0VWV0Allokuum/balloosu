const { Controller, Get, Post, Param, Body, UseGuards } = require('@nestjs/common');
const { ChatService } = require('./chat.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');

@Controller('chat')
@UseGuards(JwtGuard)
class ChatController {
  constructor(chatService) {
    this.chatService = chatService;
  }

  @Get()
  async getChats(@Req() req) {
    return this.chatService.getChats(req.user.id);
  }

  @Post('create')
  async createChat(@Req() req, @Body() body) {
    return this.chatService.createChat(req.user.id, body.userIds, body.type);
  }

  @Get('search')
  async searchUsers(@Query('query') query, @Req() req) {
    return this.chatService.searchUsers(query, req.user.id);
  }

  @Get(':id/messages')
  async getMessages(@Param('id') id) {
    return this.chatService.getMessages(id);
  }
}

module.exports = { ChatController };