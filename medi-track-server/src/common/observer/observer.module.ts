// src/observe/observe.module.ts
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';

export const {
  ObserveModule: BaseObserveModule,
  ObserveInstrument,
} = createObserveModule();

@Module({
  imports: [
    BaseObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY,
      appSecret: process.env.OBSERVE_APP_SECRET,
      serviceId: 'medi-track-server',
    }),
  ],
  exports: [BaseObserveModule],
})
export class ObserveModule {}
