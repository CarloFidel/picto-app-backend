import { ApiProperty } from '@nestjs/swagger';

export class UserScheduleVisualItemResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 'https://images.unsplash.com/photo-example' })
  url!: string;

  @ApiProperty({ example: 'IMAGE' })
  type!: string;

  @ApiProperty({ example: 'Desayunar' })
  word!: string;
}

export class UserScheduleItemResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 1 })
  position!: number;

  @ApiProperty({ type: () => UserScheduleVisualItemResponseDto })
  visualItem!: UserScheduleVisualItemResponseDto;
}

export class UserScheduleResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 'rutina de la mañana' })
  title!: string;

  @ApiProperty({ type: () => UserScheduleItemResponseDto, isArray: true })
  scheduleItems!: UserScheduleItemResponseDto[];
}

export class SchedulesByUserResponseDto {
  @ApiProperty({
    type: () => UserScheduleResponseDto,
    isArray: true,
    description: 'Schedules belonging to the authenticated user.',
  })
  schedule!: UserScheduleResponseDto[];
}
