const { Injectable } = require('@nestjs/common');
const YandexDisk = require('yandex-disk').YandexDisk;
const fs = require('fs');
const Datastore = require('nedb');

@Injectable()
class UploadService {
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
          if (err) rej(err);
          else res(link);
        });
      });
    } else {
      // Local
      url = `/uploads/${file.filename}`;
    }

    // Clean temp if Yandex
    if (user.use_yandex_disk) fs.unlinkSync(file.path);

    // Save to attachments db
    const attachment = { id: Date.now().toString(), type, url, name: file.originalname, userId };
    await new Promise((res, rej) => this.attachmentsDb.insert(attachment, (err) => err ? rej(err) : res()));

    return { url, name: file.originalname };
  }

  findUser(id) {
    return new Promise((res, rej) => this.usersDb.findOne({ id }, (err, doc) => err ? rej(err) : res(doc)));
  }
}

module.exports = { UploadService };