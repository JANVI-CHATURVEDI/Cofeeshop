import { getCheckoutStore } from '../server/checkoutStore';
import { paymentConfig } from '../server/razorpay';
import { handleRequest } from '../server/response';
import { receiveWebhook } from '../server/webhook';

export default {
  fetch(request: Request) {
    return handleRequest(() =>
      receiveWebhook(request, paymentConfig().webhookSecret, event => getCheckoutStore().recordPayment(event)),
    );
  },
};
