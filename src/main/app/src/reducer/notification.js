import * as actionTypes from "../actions/actionTypes";

const defaultState = {
   email: "",
   sms1: "",
   sms2: "",
   enableSms: false,
   enableEmail: false
};
export default function reducer(state = defaultState, action) {
   switch (action.type) {
      case actionTypes.SET_NOTIFICATION_DETAILS: {
         return {
            ...state,
            ...action.payload
         };
      }
      default:
         return {
            ...state
         };
   }
}

