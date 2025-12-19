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
const YandexDisk = require('yandex-disk').YandexDisk;
const fs = require('fs');
const Datastore = require('nedb');
let UploadService = class UploadService {
    constructor() {
        this.usersDb = new Datastore({ filename: './db/users.db', autoload: true });
        this.attachmentsDb = new Datastore({ filename: './db/attachments.db', autoload: true });
    }
    async upload(userId, file, type) {
        const user = await this.findUser(userId);
        let url;
        if (user.use_yandex_disk && user.yandex_id) {
            // Assume access_token stored in user or fetch
            const disk = new YandexDisk(user.access_token); // Or from yandex_id
            url = await new Promise((res, rej) => {
                disk.uploadFile(file.path, `/balloo/${type}/${file.filename}`, (err, link) => {
                    if (err)
                        rej(err);
                    else
                        res(link);
                });
            });
        }
        else {
            // Local
            url = `/uploads/${file.filename}`;
        }
        // Clean temp if Yandex
        if (user.use_yandex_disk)
            fs.unlinkSync(file.path);
        // Save to attachments db
        const attachment = { id: Date.now().toString(), type, url, name: file.originalname, userId };
        await new Promise((res, rej) => this.attachmentsDb.insert(attachment, (err) => err ? rej(err) : res()));
        return { url, name: file.originalname };
    }
    findUser(id) {
        return new Promise((res, rej) => this.usersDb.findOne({ id }, (err, doc) => err ? rej(err) : res(doc)));
    }
};
UploadService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [])
], UploadService);
module.exports = { UploadService };
