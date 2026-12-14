import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ShedulesService } from './shedules.service';
import { CreateSheduleDto } from './dto/create-shedule.dto';
import { UpdateSheduleDto } from './dto/update-shedule.dto';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../auth/entities/auth.entity';
import { Auth } from '../auth/decorators/auth.decorator';
import { SaveAllDto } from './dto/save-all-shedule.dto';
<<<<<<< HEAD
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { scheduleResponseExamples } from './utility/schedule-response.examples';
=======
import { ApiOkResponse, ApiResponse } from '@nestjs/swagger';
import { Shedule } from './entities/shedule.entity';
import { SchedulesByUserResponseDto } from './dto/schedules-by-user-response.dto';
>>>>>>> e80d03b (feat(seed): implement seed module with user and schedule creation functionality, including DTOs and controller)

@ApiTags('schedules')
@ApiBearerAuth()
@Controller('shedules')
export class ShedulesController {
  constructor(private readonly shedulesService: ShedulesService) {}

  @ApiOperation({
    summary: 'Create a schedule with its visual items',
    description:
      'Creates a schedule for the authenticated user and saves each submitted visual item and schedule item.',
  })
  @ApiResponse({
    status: 201,
    description: 'Schedule created successfully',
    schema: { example: scheduleResponseExamples.create },
  })
  @ApiResponse({
    status: 400,
    description:
      'Invalid request data, validation failed, or the user already has a schedule with this title',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while creating the schedule',
  })
  @Post('create')
  @Auth()
  createFull(@Body() saveAllDto: SaveAllDto, @GetUser() user: User) {
    return this.shedulesService.createFull(saveAllDto, user);
  }

  @ApiOperation({
    summary: 'Find one of the authenticated user\'s schedules',
    description:
      'Searches by schedule UUID or title. Returns null when no schedule belonging to the authenticated user matches.',
  })
  @ApiParam({
    name: 'term',
    description: 'Schedule UUID or title',
    example: 'morning routine',
  })
  @ApiResponse({
    status: 200,
    description: 'Schedule found, or null if no matching schedule exists',
    schema: { example: scheduleResponseExamples.findOne },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while retrieving the schedule',
  })
  @Get(':term')
  @Auth()
  findOneBy(@Param('term') term: string, @GetUser() user: User) {
    return this.shedulesService.findOneBy(term, user);
  }

<<<<<<< HEAD
  @ApiOperation({
    summary: 'List schedules for the authenticated user',
    description:
      'Returns the user\'s schedules with their schedule items and associated visual items, together with the authenticated user data.',
  })
  @ApiResponse({
    status: 200,
    description: 'Schedules retrieved successfully for the authenticated user',
    schema: { example: scheduleResponseExamples.findAllByUser },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while retrieving user schedules',
  })
=======
  @ApiOkResponse({
    description:
      'Schedules and their visual items retrieved for the authenticated user. The response does not include userData.',
    type: SchedulesByUserResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized: authentication required or invalid token'})
  @ApiResponse({ status: 403, description: 'Forbidden: user not allowed to access these schedules'})
  @ApiResponse({ status: 500, description: 'Internal server error while retrieving user schedules'})
>>>>>>> e80d03b (feat(seed): implement seed module with user and schedule creation functionality, including DTOs and controller)
  @Get('find/ByUser')
  @Auth()
  findAllByUser(@GetUser() user: User) {
    return this.shedulesService.findAllByUser(user);
  }

  @ApiOperation({
    summary: 'Update a schedule title',
    description:
      'Updates the title of a schedule owned by the authenticated user. Titles must be unique per user.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the schedule to update',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: 200,
    description: 'Schedule updated successfully',
    schema: { example: scheduleResponseExamples.update },
  })
  @ApiResponse({
    status: 400,
    description:
      'Invalid update data, validation failed, or the title is already in use',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 404, description: 'Schedule not found' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while updating the schedule',
  })
  @Patch('edit/:id')
  @Auth()
  update(
    @Param('id') id: string,
    @Body() updateSheduleDto: UpdateSheduleDto,
    @GetUser() user: User,
  ) {
    return this.shedulesService.update(id, updateSheduleDto, user);
  }

  @ApiOperation({
    summary: 'Delete a schedule',
    description:
      'Deletes a schedule owned by the authenticated user and its related items.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the schedule to delete',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: 200,
    description: 'Schedule deleted successfully',
    schema: { example: scheduleResponseExamples.remove },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 404, description: 'Schedule not found' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while deleting the schedule',
  })
  @Delete('delete/:id')
  @Auth()
  remove(@Param('id') id: string, @GetUser() user: User) {
    return this.shedulesService.remove(id, user);
  }
}
