const { Module } = require('@nestjs/common');
const { ChatController } = require('./chat.controller');
const { ChatService } = require('./chat.service');
exports.ChatModule = class ChatModule {
};
exports.ChatModule.decorators = [
    { type: Module, args: [{
                controllers: [ChatController],
                providers: [ChatService]
            }] }
];
