import AppUtil from "../util/appUtil";
import {getService} from "./clientService"

const axios = getService();
/**
 * api to get track details
 * @returns {AxiosPromise<any>}
 */
export const getTrackDetails = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);


/**
 * Api to get track Lat and Lang
 * @returns {AxiosPromise<any>}
 */
export const getTrackLatLng = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);

/**
 * Api to get device data.
 * @returns {AxiosPromise<any>}
 */
export const getDeviceData =  () => axios.get(`${AppUtil.getAppUrl()}/trace/vehiclesdata`);

/**
 * Api to stop vehicle
 * @param {String} vehicleNumber
 */
export const stopVehicle = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/stopvehicle/number/${vehicleNumber}`)
