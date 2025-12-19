const { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } = require('@nestjs/common');

@Injectable()
class ValidationPipe {
  transform(value, metadata) {
    // Implement validation logic, e.g., for MIME types
    if (metadata.type === 'body') {
      // Validate fields
      if (!value.email || !value.password) {
        throw new BadRequestException('Validation failed');
      }
    }
    return value;
  }
}

module.exports = { ValidationPipe };