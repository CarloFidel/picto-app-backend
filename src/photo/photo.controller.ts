import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { PhotoService } from './photo.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { UploadApiResponse } from 'cloudinary';
import { fileFilter } from './helper/fileFilte';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../auth/entities/auth.entity';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { Auth } from '../auth/decorators/auth.decorator';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Photo } from './entities/photo.entity';

@ApiTags('photos')
@ApiBearerAuth()
@Controller('photo')
export class PhotoController {
  constructor(private readonly photoService: PhotoService) {}

  @ApiOperation({
    summary: 'Upload a photo',
    description:
      'Uploads a JPG, JPEG, PNG, or GIF image (maximum 5 MB) for the authenticated user and associates it with a word. A user can have up to 20 photos.',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Image file and its associated word',
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        word: { type: 'string', example: 'apple' },
      },
      required: ['file', 'word'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Photo uploaded successfully',
    schema: {
      example: {
        url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        message: 'Picture loaded correctly',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid word, no file uploaded, or unsupported image format',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 413, description: 'File too large' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while uploading or saving the photo',
  })
  @Post('upload')
  @Auth()
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: fileFilter,
      storage: memoryStorage(),
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  async upLoadFile(
    @UploadedFile() file: Express.Multer.File,
    @GetUser() user: User,
    @Body() createPhotoDto: CreatePhotoDto,
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    const uploadResult: UploadApiResponse = await this.photoService.saveImage(
      file,
      user,
      createPhotoDto,
    );

    return {
      url: uploadResult.secure_url,
      message: 'Picture loaded correctly',
    };
  }

  @ApiOperation({
    summary: 'Upload an avatar',
    description:
      "Uploads a JPG, JPEG, PNG, or GIF image (maximum 5 MB) and sets it as the authenticated user's avatar.",
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Avatar image file',
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
      required: ['file'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Avatar uploaded successfully; returns its secure URL',
    schema: {
      type: 'string',
      example: 'https://res.cloudinary.com/demo/image/upload/avatar.jpg',
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 404, description: 'Authenticated user not found' })
  @ApiResponse({ status: 413, description: 'File too large' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while uploading or saving the avatar',
  })
  @Post('avatar')
  @Auth()
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: fileFilter,
      storage: memoryStorage(),
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  async uploadAvatar(
    @UploadedFile() file: Express.Multer.File,
    @GetUser() user: User,
  ) {
    return this.photoService.uploadAvatar(file, user);
  }

  @ApiOperation({
    summary: "List the authenticated user's photos",
    description: 'Returns all photos associated with the authenticated user.',
  })
  @ApiResponse({
    status: 200,
    description: 'Photos retrieved successfully for the authenticated user',
    type: Photo,
    isArray: true,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while retrieving user photos',
  })
  @Get('all-from-user')
  @Auth()
  findAllfromUser(@GetUser() user: User): Promise<Photo[]> {
    return this.photoService.findAllfromUser(user);
  }

  @ApiOperation({
    summary: 'Get a photo',
    description: 'Returns a photo by its UUID.',
  })
  @ApiParam({
    name: 'photoId',
    description: 'UUID of the photo',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: 200,
    description: 'Photo retrieved successfully',
    type: Photo,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 404, description: 'Photo not found' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while retrieving photo',
  })
  @Get(':photoId')
  @Auth()
  findOne(@Param('photoId') photoId: string): Promise<Photo> {
    return this.photoService.findOne(photoId);
  }

  @ApiOperation({
    summary: 'Delete a photo',
    description: 'Permanently deletes a photo by its UUID.',
  })
  @ApiParam({
    name: 'photoId',
    description: 'UUID of the photo to delete',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: 200,
    description: 'Photo deleted successfully',
    schema: { example: { status: 200, message: 'Borrado con éxito' } },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 404, description: 'Photo not found' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while deleting photo',
  })
  @Delete('delete/:photoId')
  @Auth()
  delete(@Param('photoId') photoId: string) {
    return this.photoService.delete(photoId);
  }

  @ApiOperation({
    summary: 'Update a photo',
    description: 'Updates the word associated with a photo.',
  })
  @ApiParam({
    name: 'photoId',
    description: 'UUID of the photo to update',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiBody({ type: CreatePhotoDto })
  @ApiResponse({
    status: 200,
    description: 'Photo updated successfully',
    schema: {
      example: { status: 200, message: 'Foto actualizada correctamente' },
    },
  })
  @ApiResponse({ status: 400, description: 'Invalid update payload' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: authentication required or invalid token',
  })
  @ApiResponse({ status: 404, description: 'Photo not found' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while updating photo',
  })
  @Patch('edit/:photoId')
  @Auth()
  edit(
    @Param('photoId') photoId: string,
    @Body() createPhotoDto: CreatePhotoDto,
  ) {
    return this.photoService.edit(createPhotoDto, photoId);
  }
}

