package impl;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import model.ActionMapAction;
import model.ActionMapAlert;
import model.ActionMapAlertType;
import model.ActionMapVehicle;
import model.ActionMapping;
import model.Alert;
import model.AlertType;
import model.ConfigureFeature;
import model.DeviceMapping;
import model.Vehicle;
import model.VehicleMapping;

public class CustamiseBoundaryAlert extends DBImpl {
	
	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	public void validateDeviceData(int vehicleId) throws Exception {
		List<ActionMapping> actionObjectList = findActionByVehicle(vehicleId);
		if (actionObjectList != null) {
			List<ActionMapping> actionMappingListObject = actionObjectList;
			Object deviceObject = unique("from DeviceMapping where vehicle.id='" + vehicleId + "' and deleted=0");
			if (deviceObject != null) {
				DeviceMapping deviceMappingObject = (DeviceMapping) deviceObject;
				Vehicle vehicle = deviceMappingObject.getVehicle();
				Object vehicleMappingObject = unique("from VehicleMapping where  vehicle.id='" + vehicle.getId() + "' and deleted=0");
				String empName = "NA";
				if (vehicleMappingObject != null) {
					VehicleMapping vehicleMapping = (VehicleMapping) vehicleMappingObject;
					empName = vehicleMapping.getEmployee().getEmployeeName();
				}
				for(ActionMapping actionMapping : actionMappingListObject){
					analyseDeviceData( actionMapping, vehicle,empName);
				}
			}
		}
	}
	
	private void analyseDeviceData(ActionMapping actionMapping, Vehicle vehicle, String empName) {
		for (ActionMapAlert actionMapAlert : actionMapping.getActionMapAlerts()) {
			Alert alert = actionMapAlert.getAlert();
			String type = alert.getActionType();
			if (type.equalsIgnoreCase("boundary")) {
				String text = alert.getAlertText();
				try {
					enableAlertMessage(text, actionMapping, vehicle,empName);
				} catch (Exception e) {
					logger.error("Error whiel check boundary exceed :", e);
				}
			}
		}
	}

	public void enableAlertMessage(String alertText, ActionMapping actionMapping, Vehicle vehicle, 
			String empName) throws Exception {
		Date date = new Date();
		String groupName = actionMapping.getSubGroup().getGroup().getGroupName();
		String message = groupName + " : " + actionMapping.getSubGroup().getSubGroupName() + " : "
				+ vehicle.getVehicleNumber() + "(" + vehicle.getVehicleCode() + ") : " + empName + " : "
				+ alertText + " at " + sdf.format(date) + ".";
	
		Set<ActionMapAlertType> alertType = actionMapping.getActionMapAlertTypes();
		for (ActionMapAlertType actionAlertType : alertType) {
			AlertType alertActionType = actionAlertType.getAlertType();
			String alertMessageType = alertActionType.getName();
			for (ActionMapAction action : actionMapping.getActionMapActions()) {
				String actionEmail = action.getAction().getEmailId();
				Set<String> mobileNumbers = new HashSet<String>();
				mobileNumbers.add(action.getAction().getMobile());
				sendAlertMessage(actionEmail, alertMessageType, mobileNumbers, message);
			}
		}
	}
	
	public void sendAlertMessage(String actionEmail, String alertMessageType, Set<String> mobileNumbers, String message)
			throws Exception {
		BulkMessageServiceImpl notifyMessage = new BulkMessageServiceImpl();
		SendMail sendMail = new SendMail();
		if (alertMessageType.equalsIgnoreCase("SMS")) {
			if (getSmsStatus())
				notifyMessage.sendMessage(mobileNumbers, message);
		} else if (alertMessageType.equalsIgnoreCase("EMAIL")) {
			if (getEmailStatus())
				sendMail.sendNotification(message, "Alert Message", actionEmail);
		}

	}

	@SuppressWarnings("unchecked")
	public List<ActionMapping> findActionByVehicle(int vehicleId) {
		List<ActionMapping> actionMappingList = new ArrayList<ActionMapping>();
		Object actionMapVehicleObj = query(
				"from ActionMapVehicle where vehicle.id='" + vehicleId + "'");
		if (actionMapVehicleObj != null) {
			List<ActionMapVehicle>  actionMapVehicleList = (List<ActionMapVehicle>) actionMapVehicleObj;
			
			for(ActionMapVehicle actionMapVehicle: actionMapVehicleList){
				Object actionMapObj = unique(
						"from ActionMapping where actionMapId=" + actionMapVehicle.getActionMapId());
				ActionMapping actionMapping = (ActionMapping) actionMapObj;
				actionMappingList.add(actionMapping);
			}
			return actionMappingList;
		}
		return actionMappingList;
	}
	
	private boolean getSmsStatus() {
		List<ConfigureFeature> configList = getConfigFeatureList();
		for (ConfigureFeature configureFeatureObject : configList) {
			String name = configureFeatureObject.getName();
			if (name.equalsIgnoreCase("SmsStatus")) {
				String value = configureFeatureObject.getValue();
				if (value.equalsIgnoreCase("true"))
					return true;
			}
		}
		return false;
	}

	private boolean getEmailStatus() {
		List<ConfigureFeature> configList = getConfigFeatureList();
		for (ConfigureFeature configureFeatureObject : configList) {
			String name = configureFeatureObject.getName();
			if (name.equalsIgnoreCase("EMAILStatus")) {
				String value = configureFeatureObject.getValue();
				if (value.equalsIgnoreCase("true"))
					return true;
			}
		}
		return false;
	}
	
	@SuppressWarnings("unchecked")
	private List<ConfigureFeature> getConfigFeatureList() {
		Object configListObj = query("from ConfigureFeature where deleted=0");
		if (configListObj != null) {
			return (List<ConfigureFeature>) configListObj;
		}
		return null;
	}
	
}