const { Controller, Post, UseGuards, UseInterceptors, UploadedFile, Body, Req } = require('@nestjs/common');
const { UploadService } = require('./upload.service');
const { JwtGuard } = require('../../common/guards/jwt.guard');
const { FileInterceptor } = require('@nestjs/platform-express');
const { diskStorage } = require('multer');

const storage = diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

@Controller('upload')
@UseGuards(JwtGuard)
class UploadController {
  constructor(uploadService) {
    this.uploadService = uploadService;
  }

  @Post('photo')
  @UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) return cb(new Error('Invalid MIME'), false);
    cb(null, true);
  }}))
  async uploadPhoto(@Req() req, @UploadedFile() file) {
    return this.uploadService.upload(req.user.id, file, 'photo');
  }

  @Post('document')
  @UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
    if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.mimetype)) return cb(new Error('Invalid MIME'), false);
    cb(null, true);
  }}))
  async uploadDocument(@Req() req, @UploadedFile() file) {
    return this.uploadService.upload(req.user.id, file, 'document');
  }

  @Post('audio')
  @UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('audio/')) return cb(new Error('Invalid MIME'), false);
    cb(null, true);
  }}))
  async uploadAudio(@Req() req, @UploadedFile() file) {
    return this.uploadService.upload(req.user.id, file, 'audio');
  }

  @Post('file')
  @UseInterceptors(FileInterceptor('file', { storage }))
  async uploadFile(@Req() req, @UploadedFile() file) {
    return this.uploadService.upload(req.user.id, file, 'file');
  }

  @Post('call-record')
  @UseInterceptors(FileInterceptor('file', { storage, fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('audio/')) return cb(new Error('Invalid MIME'), false);
    cb(null, true);
  }}))
  async uploadCallRecord(@Req() req, @UploadedFile() file) {
    return this.uploadService.upload(req.user.id, file, 'call-record');
  }
}

module.exports = { UploadController };