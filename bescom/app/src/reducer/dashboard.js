import * as actionTypes from "../actions/actionTypes";

const defaultState = {
  markerFilter: "all"
};
export default function reducer(state = defaultState, action) {
  switch (action.type) {
    case actionTypes.SET_DASHBOARD_FILTER: {
      return {
        ...state,
        markerFilter: action.payload
      };
    }
    case actionTypes.RESET_DASHBOARD:{
      return defaultState;
    }
    default:
      return {
        ...state
      };
  }
}

