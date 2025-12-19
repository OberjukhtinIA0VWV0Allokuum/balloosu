const { Module } = require('@nestjs/common');
const { AuthModule } = require('./modules/auth/auth.module');
const { ChatModule } = require('./modules/chat/chat.module');
const { UploadModule } = require('./modules/upload/upload.module');
const { AdminModule } = require('./modules/admin/admin.module');
const { InvitesModule } = require('./modules/invites/invites.module');
const { AttachmentModule } = require('./modules/attachment/attachment.module');
const { StaticModule } = require('./modules/static/static.module');
exports.AppModule = class AppModule {
};
exports.AppModule.decorators = [
    { type: Module, args: [{
                imports: [AuthModule, ChatModule, UploadModule, AdminModule, InvitesModule, AttachmentModule, StaticModule]
            }] }
];
