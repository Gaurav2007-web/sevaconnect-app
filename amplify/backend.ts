import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { storage } from './storage/resource';
import { processBooking } from './functions/process-booking/resource';

defineBackend({
  auth,
  data,
  storage,
  processBooking,
});
