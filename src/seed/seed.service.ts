import { Injectable } from '@nestjs/common';
import { CreateSeedDto } from './dto/create-seed.dto';
import { UpdateSeedDto } from './dto/update-seed.dto';
import { DataSource } from 'typeorm';
import { User } from '../auth/entities/auth.entity';
import { Shedule } from '../shedules/entities/shedule.entity';
import { VisualItem } from '../visual_items/entities/visual_item.entity';
import { ScheduleItem } from '../schedule_item/entities/schedule_item.entity';
import { Photo } from '../photo/entities/photo.entity';

@Injectable()
export class SeedService {
  constructor(private readonly dataSource: DataSource) {}

  async create(_createSeedDto: CreateSeedDto) {
    const seedUserData = {
      name: 'Seed',
      lastName: 'User',
      email: 'admin@admin.com',
      password: null,
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      roles: ['user'],
      isActive: true,
    };

    const scheduleData = [
      {
        title: 'Rutina de la mañana',
        items: [
          ['Despertarse', 'photo-1500648767791-00dcc994a43e'],
          ['Levantarse', 'photo-1500530855697-b586d89ba3ee'],
          ['Lavarse la cara', 'photo-1556229010-6c3f2c9ca5f8'],
          ['Vestirse', 'photo-1503342217505-b0a15ec3261c'],
          ['Desayunar', 'photo-1546069901-ba9599a7e63c'],
        ],
      },
      {
        title: 'Higiene personal',
        items: [
          ['Ir al baño', 'photo-1584622650111-993a426fbf0a'],
          ['Lavarse las manos', 'photo-1583947215259-38e31be8751f'],
          ['Cepillarse los dientes', 'photo-1609840114035-3c981b782dfe'],
          ['Peinarse', 'photo-1522335789203-aabd1fc54bc9'],
          ['Ducharse', 'photo-1620626011761-996317b8d101'],
        ],
      },
      {
        title: 'Prepararse para salir',
        items: [
          ['Elegir la ropa', 'photo-1483985988355-763728e1935b'],
          ['Ponerse los zapatos', 'photo-1542291026-7eec264c27ff'],
          ['Preparar la mochila', 'photo-1553062407-98eeb64c6a62'],
          ['Coger las llaves', 'photo-1558618666-fcd25c85cd64'],
          ['Salir de casa', 'photo-1519608487953-e999c86e7455'],
        ],
      },
      {
        title: 'Hora de comer',
        items: [
          ['Poner la mesa', 'photo-1577140917170-285929fb55b7'],
          ['Comer verduras', 'photo-1512621776951-a57141f2eefd'],
          ['Comer', 'photo-1504674900247-0877df9cc836'],
          ['Beber agua', 'photo-1548839140-29a749e1cf4d'],
          ['Recoger la mesa', 'photo-1527515637462-cff94eecc1ac'],
        ],
      },
      {
        title: 'Rutina de la noche',
        items: [
          ['Ponerse el pijama', 'photo-1551488831-00ddcb6c6bd3'],
          ['Lavarse los dientes', 'photo-1609840114035-3c981b782dfe'],
          ['Leer un cuento', 'photo-1512820790803-83ca734da794'],
          ['Apagar la luz', 'photo-1507473885765-e6ed057f782c'],
          ['Dormir', 'photo-1511295742362-92c96bdfb2a7'],
        ],
      },
    ] as const;

    const photoData = [
      ['Manzana', 'photo-1546069901-ba9599a7e63c'],
      ['Despertarse', 'photo-1500648767791-00dcc994a43e'],
      ['Ropa', 'photo-1483985988355-763728e1935b'],
    ] as const;

    return this.dataSource.transaction(async (manager) => {
      let user = await manager.findOne(User, {
        where: { email: seedUserData.email },
      });

      if (!user) {
        user = manager.create(User, seedUserData);
        user = await manager.save(user);
      }

      const oldPhotos = await manager.find(Photo, {
        where: { user: { id: user.id } },
      });
      if (oldPhotos.length > 0) {
        await manager.remove(Photo, oldPhotos);
      }

      const photos: Array<{ id: string; url: string; word: string }> = [];
      for (const [word, imageId] of photoData) {
        const photo = manager.create(Photo, {
          url: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=800&q=80`,
          word,
          user,
        });
        await manager.save(photo);
        photos.push({ id: photo.id, url: photo.url, word: photo.word });
      }

      const oldSchedules = await manager.find(Shedule, {
        where: { user: { id: user.id } },
      });
      if (oldSchedules.length > 0) {
        await manager.remove(Shedule, oldSchedules);
      }

      const schedules: Array<{
        id: string;
        title: string;
        position: number;
        scheduleItems: Array<{
          id: string;
          position: number;
          visualItem: {
            id: string;
            url: string;
            type: string;
            word: string;
          };
        }>;
      }> = [];
      for (const [scheduleIndex, scheduleDataItem] of scheduleData.entries()) {
        const schedule = manager.create(Shedule, {
          title: scheduleDataItem.title,
          user,
        });
        await manager.save(schedule);

        const items: (typeof schedules)[number]['scheduleItems'] = [];
        for (const [itemIndex, [word, imageId]] of
          scheduleDataItem.items.entries()) {
          const visualItem = manager.create(VisualItem, {
            url: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=800&q=80`,
            type: 'IMAGE',
            word,
            shedule: schedule,
          });
          await manager.save(visualItem);

          const scheduleItem = manager.create(ScheduleItem, {
            position: itemIndex + 1,
            schedule,
            visualItem,
          });
          await manager.save(scheduleItem);

          items.push({
            id: scheduleItem.id,
            position: scheduleItem.position,
            visualItem: {
              id: visualItem.id,
              url: visualItem.url,
              type: visualItem.type,
              word: visualItem.word,
            },
          });
        }

        schedules.push({
          id: schedule.id,
          title: schedule.title,
          position: scheduleIndex + 1,
          scheduleItems: items,
        });
      }

      return {
        id: user.id,
        name: user.name,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        roles: user.roles,
        photos,
        shedule: schedules,
      };
    });
  }

  findAll() {
    return `This action returns all seed`;
  }

  findOne(id: number) {
    return `This action returns a #${id} seed`;
  }

  update(id: number, updateSeedDto: UpdateSeedDto) {
    return `This action updates a #${id} seed`;
  }

  remove(id: number) {
    return `This action removes a #${id} seed`;
  }
}
