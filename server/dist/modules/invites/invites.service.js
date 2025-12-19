var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
const { Injectable } = require('@nestjs/common');
const Datastore = require('nedb');
const crypto = require('crypto');
const { ChatService } = require('../chat/chat.service'); // Inject for adding members
let InvitesService = class InvitesService {
    constructor(chatService) {
        this.chatService = chatService;
        this.invitesDb = new Datastore({ filename: './db/invites.db', autoload: true });
        this.chatsDb = new Datastore({ filename: './db/chats.db', autoload: true });
    }
    async generateGroupInvite(creatorId, chatId, role) {
        const chat = await this.findChat(chatId);
        if (chat.owner !== creatorId)
            throw new Error('Not owner');
        const code = crypto.randomBytes(8).toString('hex');
        const invite = {
            id: Date.now().toString(),
            code,
            creator: creatorId,
            date: new Date(),
            groups: [chatId],
            roles: { [chatId]: role },
            clicks: 0
        };
        await new Promise((res, rej) => this.invitesDb.insert(invite, (err) => err ? rej(err) : res()));
        return { code };
    }
    async generateBallooInvite(creatorId, groups, roles) {
        // Validate creator owns or can invite to groups
        const code = crypto.randomBytes(8).toString('hex');
        const invite = {
            id: Date.now().toString(),
            code,
            creator: creatorId,
            date: new Date(),
            groups,
            roles,
            clicks: 0
        };
        await new Promise((res, rej) => this.invitesDb.insert(invite, (err) => err ? rej(err) : res()));
        return { code };
    }
    async join(userId, code) {
        const invite = await this.findInvite({ code });
        if (!invite)
            throw new Error('Invalid code');
        for (const groupId of invite.groups) {
            const role = invite.roles[groupId] || 'member';
            await this.addToGroup(userId, groupId, role);
        }
        await new Promise((res, rej) => this.invitesDb.update({ code }, { $inc: { clicks: 1 } }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async getMyInvites(creatorId) {
        return new Promise((res, rej) => this.invitesDb.find({ creator: creatorId }, (err, docs) => err ? rej(err) : res(docs)));
    }
    async deleteInvite(creatorId, id) {
        const invite = await this.findInvite({ id });
        if (invite.creator !== creatorId)
            throw new Error('Not creator');
        await new Promise((res, rej) => this.invitesDb.remove({ id }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async addToGroup(userId, groupId, role) {
        await new Promise((res, rej) => this.chatsDb.update({ id: groupId }, { $push: { members: userId }, $set: { [`roles.${userId}`]: role } }, {}, (err) => err ? rej(err) : res()));
    }
    findInvite(query) {
        return new Promise((res, rej) => this.invitesDb.findOne(query, (err, doc) => err ? rej(err) : res(doc)));
    }
    findChat(id) {
        return new Promise((res, rej) => this.chatsDb.findOne({ id }, (err, doc) => err ? rej(err) : res(doc)));
    }
};
InvitesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Object])
], InvitesService);
module.exports = { InvitesService };
