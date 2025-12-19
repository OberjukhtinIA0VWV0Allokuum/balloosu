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
const fs = require('fs');
let StaticService = class StaticService {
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
};
StaticService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [])
], StaticService);
module.exports = { StaticService };
