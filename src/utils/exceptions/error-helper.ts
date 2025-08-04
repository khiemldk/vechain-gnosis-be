import {
  BadRequestException,
  ForbiddenException,
  HttpStatus,
  NotFoundException,
  PayloadTooLargeException,
  UnauthorizedException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { getErrorMessage } from '../constants/error-messages';

export interface ErrorField {
  [key: string]: string;
}

export class ErrorHelper {
  /**
   * Formats error messages to ensure consistent format
   */
  private static formatErrors(errors: ErrorField): ErrorField {
    const formattedErrors: ErrorField = {};
    for (const [key, value] of Object.entries(errors)) {
      formattedErrors[key] = getErrorMessage(value);
    }
    return formattedErrors;
  }

  /**
   * Throws UnprocessableEntityException with standardized format
   */
  static unprocessableEntity(errors: ErrorField): never {
    throw new UnprocessableEntityException({
      status: HttpStatus.UNPROCESSABLE_ENTITY,
      errors: this.formatErrors(errors),
    });
  }

  /**
   * Throws BadRequestException with standardized format
   */
  static badRequest(errors: ErrorField): never {
    throw new BadRequestException({
      status: HttpStatus.BAD_REQUEST,
      errors: this.formatErrors(errors),
    });
  }

  /**
   * Throws UnauthorizedException with standardized format
   */
  static unauthorized(errors?: ErrorField): never {
    if (errors) {
      throw new UnauthorizedException({
        status: HttpStatus.UNAUTHORIZED,
        errors: this.formatErrors(errors),
      });
    }
    throw new UnauthorizedException({
      status: HttpStatus.UNAUTHORIZED,
      errors: this.formatErrors({
        auth: 'unauthorized',
      }),
    });
  }

  /**
   * Throws ForbiddenException with standardized format
   */
  static forbidden(errors: ErrorField): never {
    throw new ForbiddenException({
      status: HttpStatus.FORBIDDEN,
      errors: this.formatErrors(errors),
    });
  }

  /**
   * Throws NotFoundException with standardized format
   */
  static notFound(errors: ErrorField): never {
    throw new NotFoundException({
      status: HttpStatus.NOT_FOUND,
      errors: this.formatErrors(errors),
    });
  }

  /**
   * Throws PayloadTooLargeException with standardized format
   */
  static payloadTooLarge(errors: ErrorField): never {
    throw new PayloadTooLargeException({
      status: HttpStatus.PAYLOAD_TOO_LARGE,
      errors: this.formatErrors(errors),
    });
  }
}
