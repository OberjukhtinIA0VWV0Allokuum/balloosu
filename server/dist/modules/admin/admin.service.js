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
const { exec } = require('child_process');
let AdminService = class AdminService {
    constructor() {
        this.agentsDb = new Datastore({ filename: './db/support_agents.db', autoload: true });
        this.merchDb = new Datastore({ filename: './db/merch.db', autoload: true });
        this.featuresDb = new Datastore({ filename: './db/features.db', autoload: true });
        this.usersDb = new Datastore({ filename: './db/users.db', autoload: true });
        this.chatsDb = new Datastore({ filename: './db/chats.db', autoload: true });
        this.messagesDb = new Datastore({ filename: './db/messages.db', autoload: true });
    }
    async getStats() {
        const [users, chats, messages] = await Promise.all([
            new Promise(r => this.usersDb.count({}, (e, c) => r(c))),
            new Promise(r => this.chatsDb.count({}, (e, c) => r(c))),
            new Promise(r => this.messagesDb.count({}, (e, c) => r(c)))
        ]);
        return { users, chats, messages };
    }
    async getAgents() {
        return new Promise((res, rej) => this.agentsDb.find({}, (err, docs) => err ? rej(err) : res(docs)));
    }
    async addAgent(data) {
        data.id = Date.now().toString();
        await new Promise((res, rej) => this.agentsDb.insert(data, (err) => err ? rej(err) : res()));
        return data;
    }
    async editAgent(id, data) {
        await new Promise((res, rej) => this.agentsDb.update({ id }, { $set: data }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async deleteAgent(id) {
        await new Promise((res, rej) => this.agentsDb.remove({ id }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    // Similar for getMerch, addMerch, editMerch, deleteMerch
    async getMerch() {
        return new Promise((res, rej) => this.merchDb.find({}, (err, docs) => err ? rej(err) : res(docs)));
    }
    async addMerch(data) {
        data.id = Date.now().toString();
        await new Promise((res, rej) => this.merchDb.insert(data, (err) => err ? rej(err) : res()));
        return data;
    }
    async editMerch(id, data) {
        await new Promise((res, rej) => this.merchDb.update({ id }, { $set: data }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async deleteMerch(id) {
        await new Promise((res, rej) => this.merchDb.remove({ id }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    // Similar for features
    async getFeatures() {
        return new Promise((res, rej) => this.featuresDb.find({}, (err, docs) => err ? rej(err) : res(docs)));
    }
    async addFeature(data) {
        data.id = Date.now().toString();
        await new Promise((res, rej) => this.featuresDb.insert(data, (err) => err ? rej(err) : res()));
        return data;
    }
    async editFeature(id, data) {
        await new Promise((res, rej) => this.featuresDb.update({ id }, { $set: data }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async deleteFeature(id) {
        await new Promise((res, rej) => this.featuresDb.remove({ id }, {}, (err) => err ? rej(err) : res()));
        return { success: true };
    }
    async updateFromGitHub() {
        return new Promise((res, rej) => {
            exec('git pull origin main', (err, stdout, stderr) => {
                if (err)
                    rej(err);
                else
                    res({ output: stdout, error: stderr });
            });
        });
    }
};
AdminService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [])
], AdminService);
module.exports = { AdminService };
