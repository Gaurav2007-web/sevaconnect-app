import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'sevaConnectMedia',
  access: (allow) => ({
    'kyc-docs/*': [
      allow.guest.to(['read', 'write']),
      allow.authenticated.to(['read', 'write', 'delete']),
    ],
    'issue-photos/*': [
      allow.guest.to(['read', 'write']),
      allow.authenticated.to(['read', 'write', 'delete']),
    ],
  }),
});
