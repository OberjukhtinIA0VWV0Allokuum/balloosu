const { Controller, Get } = require('@nestjs/common');
const { StaticService } = require('./static.service');

@Controller('static')
class StaticController {
  constructor(staticService) {
    this.staticService = staticService;
  }

  @Get('features')
  async getFeatures() {
    return this.staticService.getFeatures();
  }

  @Get('merch')
  async getMerch() {
    return this.staticService.getMerch();
  }

  // For static pages content if needed, e.g.
  @Get('rules')
  async getRules() {
    return this.staticService.getStaticContent('rules');
  }

  // Similar for privacy, guide, etc.
}

module.exports = { StaticController };