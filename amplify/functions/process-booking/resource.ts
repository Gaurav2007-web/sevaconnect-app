import { defineFunction } from '@aws-amplify/backend';

export const processBooking = defineFunction({
  name: 'process-booking',
  entry: './handler.ts',
});
