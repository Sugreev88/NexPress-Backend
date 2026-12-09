import "dotenv/config";
import express from "express";
import fs from "fs";
import cors from "cors";
import https from "https";
import http from "http";
import { globalErrorHandler } from "./middleware/globalErrorHandler.js";
import { handle_InvalidRoute } from "./middleware/invalidRouteHandler.js";
import { logsHandler } from "./middleware/logsHandler.js";
import * as db from "./infrastructure/db/db.js";
import { initializeRoutes } from "./routes/index.js";
import * as workerFile from "./infrastructure/worker/trip.worker.js";
import { initSocket } from "./infrastructure/socket/socket.js";
const { ENVIRONMENT, P_KEY_PATH, C_PATH } = process.env;

const app = express();
const PORT = process.env.PORT || 3001;
const server = http.createServer(app);

//--Enable CORS--//
app.use(cors());

//--logs handler--//
if (ENVIRONMENT !== "dev") {
  app.use(logsHandler);
}
//--//

app.use(express.json());
app.use(express.text());

//-testing endpoint-//
app.get("/", (req, res) => {
  res.send("TEST");
});
//--//

//-app routes-//
initializeRoutes(app);
//--//

//-global error handler-//
app.use(globalErrorHandler);
//--//

//--handle invalid api route--//
app.use(handle_InvalidRoute);

//--connect server--//
if (ENVIRONMENT === "production") {
  const pKeyPath = P_KEY_PATH;
  const cPath = C_PATH;
  const options = {
    key: fs.readFileSync(pKeyPath),
    cert: fs.readFileSync(cPath),
  };
  let httpsServer;
  httpsServer = https.createServer(options, app);
  console.log(`✅ ENVIRONMENT = ${ENVIRONMENT}`);
  console.log(`✅ NexPress Server Started On PORT:${PORT}`);
  initSocket(server);
  httpsServer.listen(PORT);
} else {
  server.listen(PORT, () => {
    console.log(`✅ ENVIRONMENT = ${ENVIRONMENT}`);
    console.log(`✅ NexPress Server Started On PORT:${PORT}`);
  });
  initSocket(server);
}
//--//
