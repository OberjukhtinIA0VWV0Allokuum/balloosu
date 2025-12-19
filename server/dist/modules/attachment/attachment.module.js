const { Module } = require('@nestjs/common');
const { AttachmentController } = require('./attachment.controller');
const { AttachmentService } = require('./attachment.service');
exports.AttachmentModule = class AttachmentModule {
};
exports.AttachmentModule.decorators = [
    { type: Module, args: [{
                controllers: [AttachmentController],
                providers: [AttachmentService]
            }] }
];
