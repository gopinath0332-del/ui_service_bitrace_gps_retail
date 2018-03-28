import { combineReducers } from "redux";

import app from "./app";
import dashboard from "./dashboard";

export default combineReducers({
   app,
   dashboard
});