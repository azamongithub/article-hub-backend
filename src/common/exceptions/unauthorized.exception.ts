import { UnauthorizedException } from '@nestjs/common';

export class UnauthorizedAccessException extends UnauthorizedException {
  constructor(message = 'Unauthorized access') {
    super(message);
  }
}

