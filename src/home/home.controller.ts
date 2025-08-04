import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';

import { HomeService } from './home.service';
import { TransformResponseInterceptor } from '../utils/interceptors/transform-response.interceptor';
import { ApiResponse } from '../utils/dto/api-response.dto';

@ApiTags('Home')
@UseInterceptors(TransformResponseInterceptor)
@Controller()
export class HomeController {
  constructor(private service: HomeService) {}

  @Get()
  @ApiOkResponse({
    type: ApiResponse(),
  })
  appInfo() {
    return this.service.appInfo();
  }
}
