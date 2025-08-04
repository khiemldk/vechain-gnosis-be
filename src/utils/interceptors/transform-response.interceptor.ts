import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponseDto } from '../dto/api-response.dto';

@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<T, ApiResponseDto<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponseDto<T>> {
    return next.handle().pipe(
      map((data: T) => {
        const response = context.switchToHttp().getResponse();
        const statusCode = response.statusCode;

        // Handle cases where data might have a message property
        let message = 'Success';
        let responseData: T | undefined = data;

        if (data && typeof data === 'object' && 'message' in data) {
          message = (data as any).message || message;
          // Remove message from data if it exists
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { message: _, ...rest } = data as any;
          responseData = Object.keys(rest).length > 0 ? (rest as T) : undefined;
        }

        // Handle different status codes
        if (statusCode >= 200 && statusCode < 300) {
          if (statusCode === 201) {
            message = 'Created successfully';
          } else if (statusCode === 204) {
            message = 'No content';
            responseData = undefined;
          }
        }

        return {
          statusCode,
          message,
          data: responseData,
        } as ApiResponseDto<T>;
      }),
    );
  }
}
