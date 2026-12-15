import { ApiProperty } from '@nestjs/swagger';

export class SeedVisualItemResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({
    example:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  })
  url!: string;

  @ApiProperty({ example: 'IMAGE' })
  type!: string;

  @ApiProperty({ example: 'Despertarse' })
  word!: string;
}

export class SeedScheduleItemResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 1 })
  position!: number;

  @ApiProperty({ type: () => SeedVisualItemResponseDto })
  visualItem!: SeedVisualItemResponseDto;
}

export class SeedScheduleResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 'rutina de la mañana' })
  title!: string;

  @ApiProperty({ example: 1 })
  position!: number;

  @ApiProperty({
    type: () => SeedScheduleItemResponseDto,
    isArray: true,
    description: 'Five visual items saved in this schedule.',
  })
  scheduleItems!: SeedScheduleItemResponseDto[];
}

export class SeedPhotoResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({
    example:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  })
  url!: string;

  @ApiProperty({ example: 'Manzana' })
  word!: string;
}

export class SeedResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 'Seed' })
  name!: string;

  @ApiProperty({ example: 'User' })
  lastName!: string;

  @ApiProperty({ example: 'admin@admin.com' })
  email!: string;

  @ApiProperty({
    example:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  })
  avatar!: string;

  @ApiProperty({ type: [String], example: ['user'] })
  roles!: string[];

  @ApiProperty({
    type: () => SeedPhotoResponseDto,
    isArray: true,
    description: 'Photos created for the seed user.',
  })
  photos!: SeedPhotoResponseDto[];

  @ApiProperty({
    type: () => SeedScheduleResponseDto,
    isArray: true,
    description: 'Five saved schedules, each containing five visual items.',
  })
  shedule!: SeedScheduleResponseDto[];
}
