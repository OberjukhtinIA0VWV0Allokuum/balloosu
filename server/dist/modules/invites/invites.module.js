const { Module } = require('@nestjs/common');
const { InvitesController } = require('./invites.controller');
const { InvitesService } = require('./invites.service');
exports.InvitesModule = class InvitesModule {
};
exports.InvitesModule.decorators = [
    { type: Module, args: [{
                controllers: [InvitesController],
                providers: [InvitesService]
            }] }
];
