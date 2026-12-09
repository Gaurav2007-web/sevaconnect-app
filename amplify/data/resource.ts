import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { processBooking } from '../functions/process-booking/resource';

const schema = a.schema({
  Provider: a
    .model({
      name: a.string().required(),
      category: a.string().required(),
      city: a.string().required(),
      rating: a.float(),
      jobs: a.integer(),
      price: a.integer().required(),
      experience: a.string(),
      verified: a.boolean(),
      kycDocumentKey: a.string(),
    })
    .authorization((allow) => [
      allow.publicApiKey(),
      allow.authenticated(),
    ]),

  Booking: a
    .model({
      bookingCode: a.string(),
      service: a.string(),
      provider: a.string(),
      providerName: a.string(),
      customer: a.string(),
      customerName: a.string(),
      phone: a.string().required(),
      city: a.string(),
      address: a.string().required(),
      serviceTitle: a.string(),
      technicianName: a.string(),
      date: a.string().required(),
      time: a.string().required(),
      isExpress: a.boolean(),
      promoApplied: a.string(),
      total: a.integer().required(),
      fee: a.integer().required(),
      otp: a.string().required(),
      status: a.string().required(),
      issuePhotoKey: a.string(),
    })
    .authorization((allow) => [
      allow.publicApiKey(),
      allow.authenticated(),
    ]),

  verifyAndQuoteBooking: a
    .query()
    .arguments({
      serviceName: a.string().required(),
      basePrice: a.integer().required(),
      isExpress: a.boolean(),
      promoCode: a.string(),
    })
    .returns(a.string())
    .authorization((allow) => [allow.publicApiKey(), allow.authenticated()])
    .handler(a.handler.function(processBooking)),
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
