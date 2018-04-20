import * as actionTypes from "./actionTypes";

/**
 * action method to set filter type
 * @param {String} payload
 */
export const setDashboardFilter = payload => ({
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
export const setDeviceDetails = payload => ({
  type: actionTypes.SET_DEVICE_DETAILS,
  payload
});


/**
 * Method to set vehicle in report
 * @param {string} payload
 */
export const setReportVehicle = payload => ({
  type: actionTypes.SET_REPORT_VEHICLE,
  payload
})


/**
 * Method to set vehicles list in report screen
 * @param {Array of objects} payload
 */
export const setReportVehicles = payload => ({
  type: actionTypes.SET_REPORT_VEHICLES_LIST,
  payload
});

/**
 * Method to set reports filter
 * @param {object} payload
 */
export const setReportFilter = payload =>({
  type: actionTypes.SET_REPORT_FILTERS,
  payload
})


/**
 * Method to set Notifications details.
 * @param {Object} payload
 */
export const setNotifications = payload =>({
  type: actionTypes.SET_NOTIFICATION_DETAILS,
  payload
});


/**
 * Method to show marker when selected from summary table.
 * @param {Object} payload
 */
export const showMarkerInfo = (payload) =>({
  type: actionTypes.SHOW_DASHBOARD_MARKER_INFO,
  payload
});


/**
 * Method to hide marker when selected from summary table.
 * @param {Object} payload
 */
export const hideMarkerInfo = () =>({
  type: actionTypes.HIDE_DASHBOARD_MARKER_INFO
});
