import { combineReducers } from "redux";

import app from "./app";
import dashboard from "./dashboard";
import reports from "./reports";

export default combineReducers({
   app,
   dashboard,
   reports
});