const { Controller, Post, Put, Param, Body, UseGuards } = require('@nestjs/common');
const { AttachmentService } = require('./attachment.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');

@Controller('attachment')
@UseGuards(JwtGuard)
class AttachmentController {
  constructor(attachmentService) {
    this.attachmentService = attachmentService;
  }

  @Post('vote/:messageId')
  async vote(@Param('messageId') messageId, @Body() { optionId }) {
    return this.attachmentService.vote(messageId, optionId);
  }

  @Put('update/:messageId')
  async update(@Param('messageId') messageId, @Body() body) {
    return this.attachmentService.update(messageId, body);
  }

  // For templates (group only)
  @Post('template/:chatId')
  async addTemplate(@Param('chatId') chatId, @Body() body) {
    return this.attachmentService.addTemplate(chatId, body);
  }

  @Get('templates/:chatId')
  async getTemplates(@Param('chatId') chatId) {
    return this.attachmentService.getTemplates(chatId);
  }

  @Delete('template/:id')
  async deleteTemplate(@Param('id') id) {
    return this.attachmentService.deleteTemplate(id);
  }
}

module.exports = { AttachmentController };