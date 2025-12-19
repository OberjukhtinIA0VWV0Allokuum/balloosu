const { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } = require('@nestjs/common');
const { AdminService } = require('./admin.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
const { Roles } = require('../../common/decorators/roles.decorator');

// Assume RolesGuard implemented similarly to JwtGuard, checking req.user.id === 'admin_id_001'

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('admin')
class AdminController {
  constructor(adminService) {
    this.adminService = adminService;
  }

  @Get('stats')
  async getStats() {
    return this.adminService.getStats();
  }

  @Get('agents')
  async getAgents() {
    return this.adminService.getAgents();
  }

  @Post('agents')
  async addAgent(@Body() body) {
    return this.adminService.addAgent(body);
  }

  @Put('agents/:id')
  async editAgent(@Param('id') id, @Body() body) {
    return this.adminService.editAgent(id, body);
  }

  @Delete('agents/:id')
  async deleteAgent(@Param('id') id) {
    return this.adminService.deleteAgent(id);
  }

  // Similar for merch and features

  @Get('merch')
  async getMerch() {
    return this.adminService.getMerch();
  }

  @Post('merch')
  async addMerch(@Body() body) {
    return this.adminService.addMerch(body);
  }

  @Put('merch/:id')
  async editMerch(@Param('id') id, @Body() body) {
    return this.adminService.editMerch(id, body);
  }

  @Delete('merch/:id')
  async deleteMerch(@Param('id') id) {
    return this.adminService.deleteMerch(id);
  }

  @Get('features')
  async getFeatures() {
    return this.adminService.getFeatures();
  }

  @Post('features')
  async addFeature(@Body() body) {
    return this.adminService.addFeature(body);
  }

  @Put('features/:id')
  async editFeature(@Param('id') id, @Body() body) {
    return this.adminService.editFeature(id, body);
  }

  @Delete('features/:id')
  async deleteFeature(@Param('id') id) {
    return this.adminService.deleteFeature(id);
  }

  @Post('update-github')
  async updateFromGitHub() {
    return this.adminService.updateFromGitHub();
  }
}

module.exports = { AdminController };