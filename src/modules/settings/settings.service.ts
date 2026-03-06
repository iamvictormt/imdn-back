import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getHomepageSettings() {
    const setting = await this.prisma.siteSetting.findUnique({
      where: {
        key: 'homepage_video',
      },
    });

    return { videoUrl: setting?.value || null };
  }

  async updateHomepageSettings(videoUrl: string) {
    const setting = await this.prisma.siteSetting.upsert({
      where: {
        key: 'homepage_video',
      },
      update: {
        value: videoUrl,
      },
      create: {
        key: 'homepage_video',
        value: videoUrl,
      },
    });

    return { videoUrl: setting.value };
  }
}
