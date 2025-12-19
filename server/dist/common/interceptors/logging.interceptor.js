var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const { Injectable, NestInterceptor, ExecutionContext, CallHandler } = require('@nestjs/common');
const { tap } = require('rxjs/operators');
let LoggingInterceptor = class LoggingInterceptor {
    intercept(context, next) {
        console.log('Before...');
        const now = Date.now();
        return next.handle().pipe(tap(() => console.log(`After... ${Date.now() - now}ms`)));
    }
};
LoggingInterceptor = __decorate([
    Injectable()
], LoggingInterceptor);
module.exports = { LoggingInterceptor };
