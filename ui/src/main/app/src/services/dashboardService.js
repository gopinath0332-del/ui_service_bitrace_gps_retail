import axios from "axios";
import AppUtil from "../util/appUtil";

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
