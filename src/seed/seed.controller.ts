import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SeedService } from './seed.service';
import { CreateSeedDto } from './dto/create-seed.dto';
import { UpdateSeedDto } from './dto/update-seed.dto';
import { ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';
import { SeedResponseDto } from './dto/seed-response.dto';

@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @ApiOperation({
    summary: 'Create or refresh the seed user, photos, and visual schedules',
  })
  @ApiCreatedResponse({
    description:
      'Seed user with three photos and five saved schedules, each containing five visual items.',
    type: SeedResponseDto,
  })
  @Post()
  create(@Body() createSeedDto: CreateSeedDto) {
    return this.seedService.create(createSeedDto);
  }

}
