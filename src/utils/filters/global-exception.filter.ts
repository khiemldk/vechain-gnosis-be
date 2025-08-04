import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiResponseDto } from '../dto/api-response.dto';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);
  private readonly isProduction = process.env.NODE_ENV === 'production';

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: any = null;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const responseObj = exceptionResponse as any;
        message = responseObj.message || exception.message;
        errors = responseObj.errors || responseObj;
      } else {
        message = exception.message;
      }

      // Only log errors that need attention
      if (status >= 500) {
        // Server errors - always log with stack trace
        this.logger.error(`[${status}] ${message} - ${request.method} ${request.url}`, exception.stack);
      } else if (status >= 400 && status < 500) {
        // Client errors - log concisely (no stack trace for expected errors like 401, 403, 404)
        if (this.shouldLogClientError(status)) {
          this.logger.warn(`[${status}] ${message} - ${request.method} ${request.url}`);
        }
      }
    } else if (exception instanceof Error) {
      message = exception.message;
      this.logger.error(`Unexpected error: ${message} - ${request.method} ${request.url}`, exception.stack);
    } else {
      this.logger.error(`Unknown exception - ${request.method} ${request.url}`, exception);
    }

    const errorResponse: ApiResponseDto<null> = {
      statusCode: status,
      message,
      error: errors,
    };

    response.status(status).json(errorResponse);
  }

  private shouldLogClientError(status: number): boolean {
    // Don't log common client errors in production to reduce noise
    if (this.isProduction) {
      // Only log 4xx errors that might indicate application issues
      return ![401, 403, 404].includes(status);
    }
    // In development, log all client errors for debugging
    return true;
  }
}
