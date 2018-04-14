import { combineReducers } from "redux";

import app from "./app";
import dashboard from "./dashboard";
import reports from "./reports";
import notification from "./notification";

export default combineReducers({
   app,
   dashboard,
   reports,
   notification
});