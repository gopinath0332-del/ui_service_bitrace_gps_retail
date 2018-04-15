import {getService} from "./clientService"
import AppUtil from "../util/appUtil";

const axios = getService();


export const getBoundaryVehicles = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);