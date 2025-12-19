const { Injectable } = require('@nestjs/common');
const { JwtService } = require('@nestjs/jwt');
const bcrypt = require('bcrypt');
const Datastore = require('nedb');
const fs = require('fs');
const fetch = require('node-fetch'); // Assume installed or use native

@Injectable()
class AuthService {
  constructor(jwtService) {
    this.jwtService = jwtService;
    this.usersDb = new Datastore({ filename: './db/users.db', autoload: true });
  }

  async register(data) {
    const { email, password, fio, birthDate, avatar, inviteCode, yandex_id } = data;
    const existing = await this.findUser({ email });
    if (existing) throw new Error('User exists');

    const salt = await bcrypt.genSalt();
    const hash = await bcrypt.hash(password, salt);
    const user = {
      id: Date.now().toString(),
      login: email.split('@')[0],
      password: hash,
      email,
      fio,
      birthDate,
      regDate: new Date(),
      regNumber: Math.floor(Math.random() * 1000000),
      avatar: avatar ? fs.readFileSync(avatar.path) : null,
      yandex_id,
      use_yandex_disk: !!yandex_id,
      linkedProfiles: []
    };

    await new Promise((res, rej) => this.usersDb.insert(user, (err, doc) => err ? rej(err) : res(doc)));

    const token = this.jwtService.sign({ id: user.id });
    // If inviteCode, process in invites service, but here assume call
    if (inviteCode) {
      // Call invitesService.processJoin(user.id, inviteCode);
    }

    return { token, user };
  }

  async login({ email, password }) {
    const user = await this.findUser({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) throw new Error('Invalid credentials');

    const token = this.jwtService.sign({ id: user.id });
    return { token, user };
  }

  async updateProfile(id, data) {
    const { fio, birthDate, avatar, use_yandex_disk } = data;
    const update = { fio, birthDate, use_yandex_disk };
    if (avatar) update.avatar = fs.readFileSync(avatar.path);

    await new Promise((res, rej) => this.usersDb.update({ id }, { $set: update }, {}, (err) => err ? rej(err) : res()));
    const updatedUser = await this.findUser({ id });
    return { success: true, user: updatedUser };
  }

  async addProfile(linkedId, data) {
    const profile = await this.register(data); // New user
    await new Promise((res, rej) => this.usersDb.update({ id: linkedId }, { $push: { linkedProfiles: profile.user.id } }, {}, (err) => err ? rej(err) : res()));
    await new Promise((res, rej) => this.usersDb.update({ id: profile.user.id }, { $set: { linkedId } }, {}, (err) => err ? rej(err) : res()));
    return { success: true, profile: profile.user };
  }

  async switchProfile(linkedId, id) {
    const profiles = await this.getProfiles(linkedId);
    if (!profiles.find(p => p.id === id)) throw new Error('Invalid profile');
    const user = await this.findUser({ id });
    const token = this.jwtService.sign({ id: user.id });
    return { token, user };
  }

  async getProfiles(linkedId) {
    const main = await this.findUser({ id: linkedId });
    const linked = await Promise.all(main.linkedProfiles.map(id => this.findUser({ id })));
    return [main, ...linked];
  }

  async yandexAuth(code) {
    const tokenRes = await fetch(`https://oauth.yandex.com/token`, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        client_id: process.env.YANDEX_CLIENT_ID,
        client_secret: process.env.YANDEX_CLIENT_SECRET
      })
    });
    const { access_token } = await tokenRes.json();

    const userRes = await fetch('https://login.yandex.ru/info', {
      headers: { Authorization: `OAuth ${access_token}` }
    });
    const yandexUser = await userRes.json();

    let user = await this.findUser({ yandex_id: yandexUser.id });
    if (!user) {
      user = await this.register({ email: yandexUser.default_email, yandex_id: yandexUser.id, password: 'yandex' }); // Or handle no password
    }

    const token = this.jwtService.sign({ id: user.id });
    return { token, user };
  }

  findUser(query) {
    return new Promise((res, rej) => this.usersDb.findOne(query, (err, doc) => err ? rej(err) : res(doc)));
  }
}

module.exports = { AuthService };