import axios from "axios";
import AppUtil from "../util/appUtil";

export const getTraceHistory = (vehicleId, fromDate, toDate) => axios.get(`${AppUtil.getAppUrl()}/trace/vehicle/id/${vehicleId}`);

/**
 * Api to get trace vehicles list
 */
export const getTraceVehicles = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);