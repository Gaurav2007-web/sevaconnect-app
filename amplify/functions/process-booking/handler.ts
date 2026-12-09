import type { Schema } from '../../data/resource';

export const handler: Schema['verifyAndQuoteBooking']['functionHandler'] = async (event) => {
  const { serviceName, basePrice, isExpress, promoCode } = event.arguments;

  const platformFee = 50;
  const expressCharge = isExpress ? 99 : 0;
  const discount = promoCode?.trim().toUpperCase() === 'FIRST50' ? 50 : 0;
  const finalTotal = Math.max(basePrice + platformFee + expressCharge - discount, basePrice);
  const serviceOtp = Math.floor(1000 + Math.random() * 9000).toString();

  return JSON.stringify({
    status: 'VERIFIED_BY_LAMBDA',
    serviceName,
    platformFee,
    expressCharge,
    discount,
    finalTotal,
    serviceOtp,
    timestamp: new Date().toISOString(),
  });
};
