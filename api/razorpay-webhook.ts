import { getCheckoutStore } from '../server/checkoutStore.js';
import { paymentConfig } from '../server/razorpay.js';
import { handleRequest } from '../server/response.js';
import { receiveWebhook } from '../server/webhook.js';

export default {
  fetch(request: Request) {
    return handleRequest(() =>
      receiveWebhook(request, paymentConfig().webhookSecret, event => getCheckoutStore().recordPayment(event)),
    );
  },
};
