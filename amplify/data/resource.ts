import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Provider: a
    .model({
      name: a.string().required(),
      category: a.string().required(),
      city: a.string().required(),
      rating: a.float(),
      jobs: a.integer(),
      price: a.integer().required(),
      experience: a.string().required(),
      verified: a.boolean(),
    })
    .authorization((allow) => [allow.publicApiKey()]),

  Booking: a
    .model({
      bookingCode: a.string().required(),
      service: a.string().required(),
      provider: a.string().required(),
      customer: a.string().required(),
      phone: a.string(),
      address: a.string().required(),
      date: a.string().required(),
      time: a.string().required(),
      isExpress: a.boolean(),
      promoApplied: a.string(),
      total: a.integer().required(),
      fee: a.integer().required(),
      otp: a.string().required(),
      status: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
