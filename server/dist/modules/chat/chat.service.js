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
const { AuthService } = require('../auth/auth.service'); // For user search
let ChatService = class ChatService {
    constructor() {
        this.chatsDb = new Datastore({ filename: './db/chats.db', autoload: true });
        this.messagesDb = new Datastore({ filename: './db/messages.db', autoload: true });
        // Assume authService injected if needed
    }
    async getChats(userId) {
        return new Promise((res, rej) => this.chatsDb.find({ members: { $in: [userId] } }, (err, docs) => err ? rej(err) : res(docs.map(chat => (Object.assign(Object.assign({}, chat), { lastMessage: chat.lastMessage || { text: '', time: '' } }))))));
    }
    async createChat(creatorId, userIds, type) {
        const members = [creatorId, ...userIds];
        const chat = {
            id: Date.now().toString(),
            type,
            members,
            tab: this.determineTab(type), // Logic for tab
            title: type === 'p2p' ? 'P2P Chat' : 'Group Chat', // Or from users
            lastMessage: null,
            owner: type !== 'p2p' ? creatorId : null
        };
        await new Promise((res, rej) => this.chatsDb.insert(chat, (err, doc) => err ? rej(err) : res(doc)));
        return chat;
    }
    determineTab(type) {
        // Logic: personal for p2p, groups for group, etc.
        if (type === 'p2p')
            return 'personal';
        if (type === 'group')
            return 'groups';
        // etc.
        return 'personal';
    }
    async searchUsers(query, excludeId) {
        // Use usersDb or authService
        const usersDb = new Datastore({ filename: './db/users.db', autoload: true });
        return new Promise((res, rej) => usersDb.find({
            $or: [
                { fio: { $regex: new RegExp(query, 'i') } },
                { login: { $regex: new RegExp(query, 'i') } },
                { email: { $regex: new RegExp(query, 'i') } }
            ],
            id: { $ne: excludeId }
        }, (err, docs) => err ? rej(err) : res(docs)));
    }
    async getMessages(chatId) {
        return new Promise((res, rej) => {
            this.messagesDb.find({ chatId }).sort({ time: 1 }).exec((err, docs) => {
                err ? rej(err) : res(docs);
            });
        });
    }
    // Called from socket for new message
    async saveMessage(payload) {
        const message = {
            id: Date.now().toString(),
            chatId: payload.chatId,
            sender: payload.sender,
            text: payload.text,
            attachment: payload.attachment,
            time: new Date()
        };
        await new Promise((res, rej) => this.messagesDb.insert(message, (err) => err ? rej(err) : res()));
        await new Promise((res, rej) => this.chatsDb.update({ id: payload.chatId }, { $set: { lastMessage: { text: payload.text, time: message.time } } }, {}, (err) => err ? rej(err) : res()));
        return message;
    }
};
ChatService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [])
], ChatService);
module.exports = { ChatService };
