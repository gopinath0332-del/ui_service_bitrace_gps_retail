import { getService } from "./clientService"
import AppUtil from "../util/appUtil";

const axios = getService();


export const getBoundaryVehicles = () => axios.get(`${AppUtil.getAppUrl()}/track/vehicles`);

export const getFence = (vehicleNumber) => axios.get(`${AppUtil.getAppUrl()}/settings/vehicle/number/${vehicleNumber}`);

export const updateFence = (payload) => axios.post(`${AppUtil.getAppUrl()}/settings/vehicles`, payload);