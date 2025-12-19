const { Controller, Post, Get, Delete, Param, Body, UseGuards, Req } = require('@nestjs/common');
const { InvitesService } = require('./invites.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');

@Controller('invites')
class InvitesController {
  constructor(invitesService) {
    this.invitesService = invitesService;
  }

  @Post('group/:chatId')
  @UseGuards(JwtGuard)
  async generateGroupInvite(@Req() req, @Param('chatId') chatId, @Body() { role }) {
    return this.invitesService.generateGroupInvite(req.user.id, chatId, role);
  }

  @Post('balloo')
  @UseGuards(JwtGuard)
  async generateBallooInvite(@Req() req, @Body() { groups, roles }) {
    return this.invitesService.generateBallooInvite(req.user.id, groups, roles);
  }

  @Post('join')
  @UseGuards(JwtGuard)
  async join(@Req() req, @Body() { code }) {
    return this.invitesService.join(req.user.id, code);
  }

  @Get('my')
  @UseGuards(JwtGuard)
  async getMyInvites(@Req() req) {
    return this.invitesService.getMyInvites(req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async deleteInvite(@Req() req, @Param('id') id) {
    return this.invitesService.deleteInvite(req.user.id, id);
  }
}

module.exports = { InvitesController };