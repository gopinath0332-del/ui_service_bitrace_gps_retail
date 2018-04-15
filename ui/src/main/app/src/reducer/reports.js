import * as actionTypes from "../actions/actionTypes";
import moment from "moment";

const defaultState = {
  selectedVehicle: null,
  vehicleList: [],
  filter: {
    startDate: moment().subtract(8, "days").format("YYYY-MM-DD HH:mm:ss"),
    endDate: moment().subtract(1, "days").format("YYYY-MM-DD HH:mm:ss")
  }
};
export default function reducer(state = defaultState, action) {
  switch (action.type) {
    case actionTypes.SET_REPORT_VEHICLE: {
      return {
        ...state,
        selectedVehicle: action.payload
      };
    }
    case actionTypes.SET_REPORT_VEHICLES_LIST: {
      return {
        ...state,
        vehicleList: action.payload.map(item => ({ ...item }))
      };
    }
    case actionTypes.SET_REPORT_FILTERS: {
      return {
        ...state,
        filter: {
          ...action.payload
        }
      };
    }
    default:
      return {
        ...state
      };
  }
}

