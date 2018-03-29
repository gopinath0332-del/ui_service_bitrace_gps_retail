import axios from "axios";
import AppUtil from "../util/appUtil";

/**
 * api to get track details
 * @returns {AxiosPromise<any>}
 */
export const getTrackDetails = () => axios.get(`${AppUtil.getAppUrl()}/getTrackDetails1Details`);


/**
 * Api to get track Lat and Lang
 * @returns {AxiosPromise<any>}
 */
export const getTrackLatLng = () => axios.get(`${AppUtil.getAppUrl()}//getTrackList1LatLong`);
