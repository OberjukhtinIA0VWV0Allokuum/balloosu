const { Module } = require('@nestjs/common');
const { AdminController } = require('./admin.controller');
const { AdminService } = require('./admin.service');
exports.AdminModule = class AdminModule {
};
exports.AdminModule.decorators = [
    { type: Module, args: [{
                controllers: [AdminController],
                providers: [AdminService]
            }] }
];
