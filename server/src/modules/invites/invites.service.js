const { Injectable } = require('@nestjs/common');
const Datastore = require('nedb');
const crypto = require('crypto');
const { ChatService } = require('../chat/chat.service'); // Inject for adding members

@Injectable()
class InvitesService {
  constructor(chatService) {
    this.chatService = chatService;
    this.invitesDb = new Datastore({ filename: './db/invites.db', autoload: true });
    this.chatsDb = new Datastore({ filename: './db/chats.db', autoload: true });
  }

  async generateGroupInvite(creatorId, chatId, role) {
    const chat = await this.findChat(chatId);
    if (chat.owner !== creatorId) throw new Error('Not owner');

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
    if (!invite) throw new Error('Invalid code');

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
    if (invite.creator !== creatorId) throw new Error('Not creator');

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
}

module.exports = { InvitesService };