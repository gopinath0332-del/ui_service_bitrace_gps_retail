import axios from "axios";

/**
 * api to get track details
 * @returns {AxiosPromise<any>}
 */
export const getTrackDetails = () => axios.get("./getTrackDetails1Details");


/**
 * Api to get track Lat and Lang
 * @returns {AxiosPromise<any>}
 */
export const getTrackLatLng = () => axios.get("./getTrackList1LatLong");
