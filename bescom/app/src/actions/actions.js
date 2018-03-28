import * as actionTypes from "./actionTypes";

/**
 * action method to set filter type
 * @param {String} payload
 */
export const setDashboardFilter = (payload) => ({
  type: actionTypes.SET_DASHBOARD_FILTER,
  payload
});

/**
 * Method to reset dashboard states
 */
export const resetDashboard = () => ({
  type: actionTypes.RESET_DASHBOARD
});


/**
 * Method to save device details to store
 * @param {Object} payload 
 */
export const setDeviceDetails = (payload) => ({
  type: actionTypes.SET_DEVICE_DETAILS,
  payload
});