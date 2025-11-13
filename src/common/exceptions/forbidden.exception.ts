import { ForbiddenException } from '@nestjs/common';

export class ForbiddenResourceException extends ForbiddenException {
  constructor(message = 'You do not have permission to access this resource') {
    super(message);
  }
}
