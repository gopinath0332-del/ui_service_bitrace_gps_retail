import { getService } from "./clientService"

import AppUtil from "../util/appUtil";

const axios = getService();

/**
 * method to get vehicles history
 * @param {object} param0
 */
export const getVehicleHistory = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehicletracedata/number/${vehicleId}/start/${startDate}/end/${endDate}`);


/**
 * Method to export vehicle history
 * @param {object} param0
 */
export const exportHistory = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehicletracedatareport/number/${vehicleId}/start/${startDate}/end/${endDate}`,{
  responseType: 'blob'
});

/**
 * Method to get geo fence  by vehicle id.
 * @param {object} param0
 */
export const getGeoFence = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehiclegeofence/number/${vehicleId}/start/${startDate}/end/${endDate}`);

/**
 * Method to export fence report.
 * @param {Object} param0
 */
export const exportFenceReport = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehiclegeofencereport/number/${vehicleId}/start/${startDate}/end/${endDate}`,{
  responseType: 'blob'
});

/**
 * Method to get over speed  by vehicle id.
 * @param {object} param0
 */
export const getSpeed = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehiclespeed/number/${vehicleId}/start/${startDate}/end/${endDate}`);


/**
 * Method to export speed report
 * @param {object} param0
 */
export const exportSpeedReport = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehiclespeedreport/number/${vehicleId}/start/${startDate}/end/${endDate}`,{
  responseType: 'blob'
});

/**
 * Method to get Vechicle SOS alerts
 * @param {Object} param0
 */
export const getSOSAlerts = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehiclesosdata/number/${vehicleId}/start/${startDate}/end/${endDate}`);


/**
 * Method to export sos
 * @param {Object} param0
 */
export const exportSOS = ({ startDate, endDate, vehicleId }) => axios.get(`${AppUtil.getAppUrl()}/vehiclesosdatareport/number/${vehicleId}/start/${startDate}/end/${endDate}`,{
  responseType: 'blob'
});
/**
 * Method to get vehicles list
 */
export const getVehicles = () => axios.get(`${AppUtil.getAppUrl()}/vehicles`);
