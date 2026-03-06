import { Body, Controller, Get, Put, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Role } from '../../decorators/role.decorator';
import { SettingsService } from './settings.service';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('/homepage')
  async getHomepageSettings() {
    return this.settingsService.getHomepageSettings();
  }

  @UseGuards(AuthGuard('jwt'))
  @Role('ADMIN')
  @Put('/homepage')
  async updateHomepageSettings(@Body() body: { videoUrl: string }) {
    return this.settingsService.updateHomepageSettings(body.videoUrl);
  }
}
