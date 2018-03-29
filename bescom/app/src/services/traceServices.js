import axios from "axios";
import AppUtil from "../util/appUtil";

export const getTraceHistory = (vehicleId, fromDate, toDate) => axios.get(`${AppUtil.getAppUrl()}/getTraceDetailsForVehicle`, {
   params: {
      vehicleId,
      fromDate,
      toDate
   }
});