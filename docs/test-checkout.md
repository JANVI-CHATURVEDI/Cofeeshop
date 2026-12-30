# Configure test checkout

The shop accepts Razorpay Test Mode credentials only. Use fictional contact and delivery details. Keep all credentials in environment variables.

1. Create an isolated Postgres database for the test store. Apply [the schema](../server/schema.sql) with `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f server/schema.sql` or run the SQL in your provider’s editor.
2. Switch the Razorpay Dashboard to **Test Mode**, then generate test keys. Enable automatic payment capture in Test Mode.
3. Copy [.env.example](../.env.example) to `.env.local` for local work. Set `DATABASE_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` in the Vercel environment you’re deploying to. The key ID must begin with `rzp_test_`. Use a separate secret for webhook authentication.
4. Deploy to Vercel with `npm run build` and output directory `dist`. For a local run with the API, use the [Vercel CLI](https://vercel.com/docs/cli/dev) and `vercel dev`. The standard Vite preview serves the storefront and runs the browser tests with payment fixtures.
5. In Razorpay Test Mode, create a webhook at `https://<deployment-domain>/api/razorpay-webhook`. Enter the webhook secret from the environment. Subscribe to `payment.captured` and `payment.failed`. Use a deployed URL to receive events.
6. Add an in-stock item, enter made-up checkout details and use a [Razorpay test payment method](https://razorpay.com/docs/payments/payments/test-card-details/). Wait for the confirmation to report success, then check that the purchased items are gone from the bag.

If checkout is cancelled or fails, use the same confirmation link to retry. Keep the link private. Its token grants access to the payment status of that order. An unfinished WELCOME15 order reserves the offer against its email and phone so concurrent checkouts cannot both spend it. Resume that order using the saved payment link. There is no automatic expiry of these reservations.

`npm run test:backend` runs pricing and signed webhook tests with an isolated PostgreSQL engine and no configured credentials. Run `npm run build` followed by `npm test` for the two browser sizes. The browser fixtures exercise the UI and don’t contact Razorpay.
