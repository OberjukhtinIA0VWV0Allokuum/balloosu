const { Injectable } = require('@nestjs/common');
const Datastore = require('nedb');
const fs = require('fs');

@Injectable()
class StaticService {
  constructor() {
    this.featuresDb = new Datastore({ filename: './db/features.db', autoload: true });
    this.merchDb = new Datastore({ filename: './db/merch.db', autoload: true });
  }

  async getFeatures() {
    return new Promise((res, rej) => this.featuresDb.find({}, (err, docs) => err ? rej(err) : res(docs)));
  }

  async getMerch() {
    return new Promise((res, rej) => this.merchDb.find({}, (err, docs) => err ? rej(err) : res(docs)));
  }

  getStaticContent(page) {
    // Hardcoded or from files
    const contents = {
      rules: 'Follow the rules...',
      privacy: 'Privacy policy...',
      guide: 'User guide...',
      // etc.
    };
    return { content: contents[page] || 'Not found' };
  }
}

module.exports = { StaticService };