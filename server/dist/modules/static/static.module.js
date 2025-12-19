const { Module } = require('@nestjs/common');
const { StaticController } = require('./static.controller');
const { StaticService } = require('./static.service');
exports.StaticModule = class StaticModule {
};
exports.StaticModule.decorators = [
    { type: Module, args: [{
                controllers: [StaticController],
                providers: [StaticService]
            }] }
];
