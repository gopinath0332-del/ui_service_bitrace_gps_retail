package impl;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import model.ActionMapAction;
import model.ActionMapAlert;
import model.ActionMapAlertType;
import model.ActionMapping;
import model.Alert;
import model.AlertType;
import model.Boundary;
import model.ConfigureFeature;
import model.Details;
import model.Device;
import model.DeviceMapping;
import model.StatusChanged;
import model.Vehicle;
import model.VehicleMapping;

public class CustamiseAlert extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	public void validateDeviceData(Details details, List<ActionMapping> actionMappingListObject) throws Exception {
		Date date = new Date();
		Object deviceObject = unique("from DeviceMapping where  device.id='" + details.getDevice().getId() + "' and deleted=0");
		if (deviceObject != null) {
			DeviceMapping deviceMappingObject = (DeviceMapping) deviceObject;
			Vehicle vehicle = deviceMappingObject.getVehicle();
			Object vehicleMappingObject = unique("from VehicleMapping where  vehicle.id='" + vehicle.getId() + "' and deleted=0");
			String empName = "NA";
			if (vehicleMappingObject != null) {
				VehicleMapping vehicleMapping = (VehicleMapping) vehicleMappingObject;
				empName = vehicleMapping.getEmployee().getEmployeeName();
			}
			
			Object boundaryObject = new BoundaryImpl().findByVehicleCode(vehicle.getId());
			StatusChanged statusChanged = new StatusChanged();
			for(ActionMapping actionMapping : actionMappingListObject){
				analyseDeviceData(details, actionMapping, vehicle,boundaryObject,statusChanged,empName);
			}
			if(statusChanged.isSpeed()){
				vehicle.setSpeedTime(sdf.format(date));
				update(vehicle);
				if(statusChanged.getSpeedInterval() == 1){
					details.setSpeedExceeded(2);
				}
				else{
					details.setSpeedExceeded(1);
				}
			}
			if (boundaryObject != null) {
				Boundary boundary = (Boundary) boundaryObject;
				if(statusChanged.isBoundary()){
					boundary.setBoundarytStatus(statusChanged.getBoundaryStatus());
					if(boundary.getBoundarytStatus() == 1){
						if(statusChanged.getBoundaryIntervalStatus() == 1){
							details.setBoundryExceeded(2);
						}
						else{
							details.setBoundryExceeded(1);
						}
					}
					boundary.setCreatedAt(sdf.format(date));
				}
				update(boundary);
			}
		}
	}

	private void analyseDeviceData(Details details, ActionMapping actionMapping, 
			Vehicle vehicleObject, Object boundaryObject, StatusChanged statusChanged,String empName)
			throws Exception {
		
		Object previousDetailObjectObj = new RequestProcessing().findDetailsImplByDeviceId(details.getDevice().getId());
		if (previousDetailObjectObj != null) {
			Details previousDetailObject = (Details) previousDetailObjectObj;
			for (ActionMapAlert actionMapAlert : actionMapping.getActionMapAlerts()) {
				Alert alert = actionMapAlert.getAlert();
				String type = alert.getActionType();
				if (type.equalsIgnoreCase("speed")) {
					int lastStatus = Integer.parseInt(previousDetailObject.getSpeed());
					int actualSpeed = Integer.parseInt(details.getSpeed());
					int speedLimit = vehicleObject.getVehicleSpeed();
					String text = alert.getAlertText();

					if (actualSpeed > speedLimit && lastStatus > speedLimit) {
						String recordedTime = vehicleObject.getSpeedTime();
						boolean status = getTimeInterval(recordedTime);
						statusChanged.setSpeed(true);
						statusChanged.setSpeedInterval(1);
						if (status) {
							enableAlertMessage(text, actionMapping, vehicleObject,empName,type,details);
						}
					} else if (actualSpeed > speedLimit && lastStatus < speedLimit) {
						statusChanged.setSpeed(true);
						enableAlertMessage(text, actionMapping, vehicleObject,empName,type,details);
					} else if (actualSpeed < speedLimit && lastStatus > speedLimit) {
						text = "vehicle running within speed limit";
						enableAlertMessage(text, actionMapping, vehicleObject,empName,type,details);
					}
				}

				if (type.equalsIgnoreCase("sos button")) {
					if(details.getSosSwitch() != null){
						if(details.getSosSwitch().equalsIgnoreCase("011"))
							enableAlertMessage(alert.getAlertText(), actionMapping, vehicleObject,empName,type,details);
					}
				}

				if (type.equalsIgnoreCase("boundary")) {
					double latitude = Double.parseDouble(details.getLatitude());
					double longtitude = Double.parseDouble(details.getLongtitude());
					int vehicleCode = vehicleObject.getId();
					logger.info("vehicle -" + vehicleCode + "  current latitude and  longtitude " + latitude + ","
							+ longtitude);
					String text = alert.getAlertText();

					if (boundaryObject != null) {
						Boundary boundary = (Boundary) boundaryObject;
						double p2Lat = Double.parseDouble(boundary.getLatitude());
						double p2Lang = Double.parseDouble(boundary.getLongitude());
						logger.info("vehicle's boundary limit latitude and longitude " + p2Lat + "," + p2Lang);
						double dist = getDistance(latitude, longtitude, p2Lat, p2Lang);
						logger.info("boundary : " + dist + ">" + boundary.getBoundaryLine());
						int bStatus = boundary.getBoundarytStatus();
						if (dist > boundary.getBoundaryLine() && bStatus == 0) {
							statusChanged.setBoundary(true);
							statusChanged.setBoundaryStatus(1);
							enableAlertMessage( text, actionMapping, vehicleObject,empName,type,details);
						} else if (dist > boundary.getBoundaryLine() && bStatus == 1) {
							String recordedTime = boundary.getCreatedAt();
							boolean status = getTimeInterval(recordedTime);
							statusChanged.setBoundary(true);
							statusChanged.setBoundaryStatus(1);
							statusChanged.setBoundaryIntervalStatus(1);
							if (status) {
								enableAlertMessage(text, actionMapping, vehicleObject,empName,type,details);
							}
						} else if (dist < boundary.getBoundaryLine() && bStatus == 1) {
							statusChanged.setBoundary(true);
							statusChanged.setBoundaryStatus(0);
							text = "Vehicle running inside boundary";
							enableAlertMessage(text, actionMapping, vehicleObject,empName,type,details);
						}
					}
				}
			}
		}
	}

	public void enableAlertMessage(String alertText, ActionMapping actionMapping,
						Vehicle vehicleObject,String empName,String type,Details details)
			throws Exception {
		Date date = new Date();
		String groupName = actionMapping.getSubGroup().getGroup().getGroupName();
		String message = groupName + " : " + actionMapping.getSubGroup().getSubGroupName() + " : "
				+ vehicleObject.getVehicleNumber()+"("+vehicleObject.getVehicleCode()+
				") : "+empName+" : " + alertText + " at " + sdf.format(date)+".";
		if (type.equalsIgnoreCase("speed")) {
			int actualSpeed = Integer.parseInt(details.getSpeed());
			int speedLimit = vehicleObject.getVehicleSpeed();
			if (actualSpeed > speedLimit){
				message = message+" Current speed is "+actualSpeed+"KM";
			}
		}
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

	public Device getDeviceDetails(String deviceType) {
		Object deviceTypeObject = unique("from Device where deviceType='" + deviceType + "' and deleted=0");
		if (deviceTypeObject != null) {
			return (Device) deviceTypeObject;
		}
		return null;
	}

	@SuppressWarnings("unchecked")
	private List<ConfigureFeature> getConfigFeatureList() {
		Object configListObj = query("from ConfigureFeature where deleted=0");
		if (configListObj != null) {
			return (List<ConfigureFeature>) configListObj;
		}
		return null;
	}

	private boolean getTimeInterval(String recordedTime) throws ParseException {
		if (recordedTime == null)
			return true;
		List<ConfigureFeature> configList = getConfigFeatureList();
		Date existingRequestTime = sdf.parse(recordedTime);
		Date currentRequestTime = new Date();
		long diff = currentRequestTime.getTime() - existingRequestTime.getTime();
		long diffMinutes = diff / (60 * 1000) % 60;
		long diffHours = diff / (60 * 60 * 1000);
		int diffInDays = (int) ((diff) / (1000 * 60 * 60 * 24));
		int year = (int) ((diff) / (1000 * 60 * 60 * 24 * 365));

		for (ConfigureFeature configureFeatureObject : configList) {
			String name = configureFeatureObject.getName();
			if (name.equalsIgnoreCase("INTERVAL")) {
				String value = configureFeatureObject.getValue();
				long value1 = Long.parseLong(value);
				if (diffMinutes >= value1 || diffHours > 0 || diffInDays > 0 || year > 0) {
					logger.info("Time limit exceeded " + diffMinutes + ">=" + value1);
					return true;
				}
			} 
		}
		return false;
	}

	public double getRadius(double x) {
		return (double) (x * Math.PI / 180);
	}

	public double getDistance(double p1Lat, double p1Lang, double p2Lat, double p2Lang) {
		int R = 6378137; // Earth’s mean radius in meter
		double dLat = getRadius(p2Lat - p1Lat);
		logger.info("latitude difference " + dLat);
		double dLong = getRadius(p2Lang - p1Lang);
		logger.info("longitude difference " + dLong);
		double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
				+ Math.cos(getRadius(p1Lat)) * Math.cos(getRadius(p2Lat)) * Math.sin(dLong / 2) * Math.sin(dLong / 2);
		double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
		double d = R * c;
		return d; // returns the distance in meter
	}

}