import { app } from "electron";
import { mainWindowConfig } from "./config/electron.js";
import WindowHelper from "./helpers/windowHelper.js";

app.whenReady().then(() => {
  WindowHelper.createWindow(app, mainWindowConfig);
});
