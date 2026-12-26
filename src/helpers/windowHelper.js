import { BrowserWindow } from "electron";
import { DEV_URL, PROD_URL } from "../config/electron.js";

// with static methods, we can call them without creating an instance of the class
class WindowHelper {
  static load(app, win) {
    if (!app.isPackaged && DEV_URL) {
      win.loadURL(DEV_URL);
    } else {
      win.loadFile(PROD_URL);
    }
  }

  static createWindow(app, config) {
    const win = new BrowserWindow(config);
    WindowHelper.load(app, win);
    return win;
  }
}

export default WindowHelper;
