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
let AttachmentService = class AttachmentService {
    constructor() {
        this.messagesDb = new Datastore({ filename: './db/messages.db', autoload: true });
        this.templatesDb = new Datastore({ filename: './db/templates.db', autoload: true });
        this.chatsDb = new Datastore({ filename: './db/chats.db', autoload: true });
    }
    async vote(messageId, optionId) {
        const message = await this.findMessage(messageId);
        if (message.attachment.type !== 'poll')
            throw new Error('Not a poll');
        // Assume votes is { optionId: count }
        if (!message.attachment.votes)
            message.attachment.votes = {};
        message.attachment.votes[optionId] = (message.attachment.votes[optionId] || 0) + 1;
        // If anonymous, don't track users
        await new Promise((res, rej) => this.messagesDb.update({ id: messageId }, { $set: { 'attachment.votes': message.attachment.votes } }, {}, (err) => err ? rej(err) : res()));
        return { success: true, results: message.attachment.votes };
    }
    async update(messageId, { itemId, checked, optionId }) {
        const message = await this.findMessage(messageId);
        const type = message.attachment.type;
        if (type === 'list') {
            const item = message.attachment.data.items.find(i => i.id === itemId);
            if (item)
                item.checked = checked;
        }
        else if (type === 'personalia') {
            if (message.attachment.data.items.find(i => i.id === itemId).multi) {
                // Toggle in selected array
                const selected = message.attachment.selected || [];
                const index = selected.indexOf(optionId);
                if (index > -1)
                    selected.splice(index, 1);
                else
                    selected.push(optionId);
                message.attachment.selected = selected;
            }
            else {
                message.attachment.selected = optionId;
            }
        }
        else {
            throw new Error('Invalid type');
        }
        await new Promise((res, rej) => this.messagesDb.update({ id: messageId }, { $set: { attachment: message.attachment } }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async addTemplate(chatId, data) {
        const chat = await this.findChat(chatId);
        if (chat.type !== 'group')
            throw new Error('Group only');
        // Check count < 21
        const templates = await this.getTemplates(chatId);
        if (templates.length >= 21)
            throw new Error('Max 21');
        const template = Object.assign({ id: Date.now().toString(), chatId }, data);
        await new Promise((res, rej) => this.templatesDb.insert(template, (err) => err ? rej(err) : res()));
        return template;
    }
    async getTemplates(chatId) {
        return new Promise((res, rej) => this.templatesDb.find({ chatId }, (err, docs) => err ? rej(err) : res(docs)));
    }
    async deleteTemplate(id) {
        await new Promise((res, rej) => this.templatesDb.remove({ id }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    findMessage(id) {
        return new Promise((res, rej) => this.messagesDb.findOne({ id }, (err, doc) => err ? rej(err) : res(doc)));
    }
    findChat(id) {
        return new Promise((res, rej) => this.chatsDb.findOne({ id }, (err, doc) => err ? rej(err) : res(doc)));
    }
};
AttachmentService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [])
], AttachmentService);
module.exports = { AttachmentService };
