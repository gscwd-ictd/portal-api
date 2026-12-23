import { INestApplication } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

export const startMicroservice = async (app: INestApplication) => {
  // backup server (.61): ENABLE_MICROSERVICES=false keeps it off the shared Redis, so the main server answers
  // every message (@MessagePattern) and the backup stays a plain HTTP API. Unset or true = on (main server).
  if (process.env.ENABLE_MICROSERVICES === 'false') {
    console.log('Microservices disabled (ENABLE_MICROSERVICES=false)');
    return;
  }
  app.connectMicroservice<MicroserviceOptions>(
    {
      transport: Transport.REDIS,
      options: {
        host: process.env.MS_HOST,
        port: parseInt(process.env.MS_PORT),
        password: process.env.MS_PASS,
        retryAttempts: 5,
        retryDelay: 3000,
      },
    },
    { inheritAppConfig: true },
  );

  await app.startAllMicroservices();
};

// public static async start(app: INestApplication) {
//   app.connectMicroservice<MicroserviceOptions>(
//     {
//       transport: Transport.REDIS,
//       options: {
//         host: process.env.MS_HOST,
//         port: parseInt(process.env.MS_PORT),
//         password: process.env.MS_PASS,
//         retryAttempts: 5,
//         retryDelay: 3000,
//       },
//     },
//     { inheritAppConfig: true },
//   );

//   await app.startAllMicroservices();
// }
