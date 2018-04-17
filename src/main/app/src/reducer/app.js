import * as actionTypes from "../actions/actionTypes";

const defaultState = {
  deviceDetails: {}
};
export default function reducer(state = defaultState, action) {
  switch (action.type) {
    case actionTypes.SET_DEVICE_DETAILS:{
       return{
          ...state,
          deviceDetails: {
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

