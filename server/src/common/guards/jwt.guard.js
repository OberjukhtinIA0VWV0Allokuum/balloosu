const { CanActivate, ExecutionContext, Injectable, UnauthorizedException } = require('@nestjs/common');
const { JwtService } = require('@nestjs/jwt');

@Injectable()
class JwtGuard {
  constructor(jwtService) {
    this.jwtService = jwtService;
  }

  canActivate(context) {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split(' ')[1];
    if (!token) {
      throw new UnauthorizedException();
    }
    try {
      const user = this.jwtService.verify(token);
      request.user = user;
      return true;
    } catch (e) {
      throw new UnauthorizedException();
    }
  }
}

module.exports = { JwtGuard };