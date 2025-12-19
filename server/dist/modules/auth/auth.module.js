const { Module } = require('@nestjs/common');
const { AuthController } = require('./auth.controller');
const { AuthService } = require('./auth.service');
const { JwtModule } = require('@nestjs/jwt');
exports.AuthModule = class AuthModule {
};
exports.AuthModule.decorators = [
    { type: Module, args: [{
                imports: [JwtModule.register({ secret: process.env.JWT_SECRET })],
                controllers: [AuthController],
                providers: [AuthService]
            }] }
];
