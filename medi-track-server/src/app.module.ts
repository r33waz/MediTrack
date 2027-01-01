// src/app.module.ts
import { Module } from '@nestjs/common';
import { ObserveModule } from './common/observer/observer.module.js';
@Module({
  imports: [ObserveModule],
})
export class AppModule {}
