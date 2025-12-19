const { Module } = require('@nestjs/common');
const { UploadController } = require('./upload.controller');
const { UploadService } = require('./upload.service');
const { MulterModule } = require('@nestjs/platform-express');
exports.UploadModule = class UploadModule {
};
exports.UploadModule.decorators = [
    { type: Module, args: [{
                imports: [MulterModule.register({ dest: './uploads' })],
                controllers: [UploadController],
                providers: [UploadService]
            }] }
];
