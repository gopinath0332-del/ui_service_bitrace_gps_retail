import * as actionTypes from "../actions/actionTypes";

const defaultState = {
  selectedVehicle: null,
  vehicleList: [],
  filter: {}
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
    default:
      return {
        ...state
      };
  }
}

