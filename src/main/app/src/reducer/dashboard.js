import * as actionTypes from "../actions/actionTypes";

const defaultState = {
  markerFilter: "all",
  markerInfo: {}
};
export default function reducer(state = defaultState, action) {
  switch (action.type) {
    case actionTypes.SET_DASHBOARD_FILTER: {
      return {
        ...state,
        markerFilter: action.payload
      };
    }
    case actionTypes.RESET_DASHBOARD: {
      return defaultState;
    }
    case actionTypes.SHOW_DASHBOARD_MARKER_INFO: {
      return {
        ...state,
        markerInfo: action.payload
      };
    }
    case actionTypes.HIDE_DASHBOARD_MARKER_INFO: {
      return {
        ...state,
        markerInfo: {}
      };
    }
    default:
      return {
        ...state
      };
  }
}

