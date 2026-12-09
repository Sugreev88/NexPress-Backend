# NexPress Backend APIs

Node.js/Express REST API for the NexPress platform, including authentication,
users, inventory, orders, consultations, addresses, CMS content, trips,
vehicles, fare rules, sockets, Redis queues, and AWS S3 file storage.

## Technology

- Node.js and Express
- MongoDB and Mongoose
- Redis and BullMQ
- Socket.IO
- JWT and bcrypt
- AWS S3
- Agora
- Google Maps Distance Matrix API
- Joi validation

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB
- Redis
- AWS S3 credentials and bucket (for file storage)
- Google Maps API key (for trip distance and traffic calculations)
- Agora App ID and certificate (for chat and RTC features)

## Setup

1. Install dependencies:

   ```powers
   npm install
   ```

2. MongoDB and Redis must be running locally, or update the matching values in
   `.env`.

3. Fill in the third-party credentials in `.env`. The file already contains
   working local defaults and generated development secrets.

4. Start in development mode:

   ```powers
   npm run dev
   ```

   Or start without nodemon:

   ```powers
   npm start
   ```

The API listens on `http://localhost:3001` by default.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `ENVIRONMENT` | `dev` or `production` |
| `PORT` | HTTP/HTTPS server port; defaults to `3001` |
| `DEFAULT_LANGUAGE` | Fallback language for responses |
| `MONGO_URI_DEV` | MongoDB connection URI |
| `REDIS_HOST` | Redis host |
| `REDIS_PORT` | Redis port |
| `REDIS_PASSWORD` | Redis password; leave empty for no password |
| `SECRET_JWT` | JWT signing secret |
| `SECRET_ENC_DEC_KEY` | 32-byte AES key encoded as 64 hexadecimal characters |
| `GOOGLE_MAPS_API_KEY` | Google Maps Distance Matrix API key |
| `AWS_ACCESS_KEY_ID` | AWS access key |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key |
| `AWS_BUCKET_NAME` | S3 bucket name |
| `AWS_REGION` | AWS region |
| `APP_ID` | Agora application ID |
| `APP_CERTIFICATE` | Agora application certificate |
| `AGORA_BASE_URL` | Agora REST API base URL |
| `LOG_LEVEL` | `DEBUG`, `INFO`, `WARNING`, `ERROR`, or `CRITICAL` |
| `DELETE_LOG_FILE_DAYS` | Age in days after which log files are deleted |
| `P_KEY_PATH` | HTTPS private-key path in production |
| `C_PATH` | HTTPS certificate path in production |

Do not commit real credentials or `.env` files. `.env` is ignored by Git.

## API Base URL

All versioned REST routes use:

```text
/api/v1
```

Available route groups:

- `/api/v1/auth`
- `/api/v1/user`
- `/api/v1/notification`
- `/api/v1/dashboard`
- `/api/v1/bank`
- `/api/v1/slot`
- `/api/v1/consultation`
- `/api/v1/prescription`
- `/api/v1/address`
- `/api/v1/cms`
- `/api/v1/trip`
- `/api/v1/inventory`
- `/api/v1/cart`
- `/api/v1/order`
- `/api/v1/vehicle-category`
- `/api/v1/vehicle-sub-category`
- `/api/v1/fare-rules`

The root health/test endpoint is `GET /`.

## Production

Set `ENVIRONMENT=production`, configure MongoDB and Redis, and provide valid
private-key and certificate paths. The application starts an HTTPS server in
production mode.
