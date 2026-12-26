import dotenv from "dotenv";
import path from "node:path";

dotenv.config();

export const mainWindowConfig = {
  width: 800,
  height: 600,
  webPreferences: {
    nodeIntegration: true,
    contextIsolation: false,
  },
  frame: false,
  resizable: false,
};

export const DEV_URL = process.env.DEV_URL;
export const PROD_URL = path.join(
  import.meta.dirname,
  "../renderer/dist/index.html",
);
