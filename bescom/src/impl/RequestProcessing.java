package impl;

import java.math.BigInteger;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.ActionMapVehicle;
import model.ActionMapping;
import model.Details;
import model.Device;
import model.DeviceMapping;
import utils.HibernateUtil;

public class RequestProcessing extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
	private Logger logger = Logger.getLogger(RequestProcessing.class);

	/*
	 * Splitting the request to get the device details
	 */
	public void requestSplit(String request, String deviceId) throws Exception {
		Date currentDate = new Date();
		Details details = new Details();
		logger.info(deviceId +" - " + request);
		String startBit = request.substring(0, 4);
		String stopBit = request.substring(request.length() - 4);
		if (startBit.equalsIgnoreCase("7878") && stopBit.equalsIgnoreCase("0d0a")) {
			Object deviceObj = findDeviceByName(deviceId);
			if (deviceObj != null) {
				Device device = (Device) deviceObj;
				DetailsImpl detailsImpl = new DetailsImpl();
				String protocolNumber = request.substring(6, 8);
				logger.info("protocol Number is " + protocolNumber);
				
				if (protocolNumber.equalsIgnoreCase("22")) {
					boolean updateLatLong = true;
					String accStatus = request.substring(60, 62);
					Object existingDetailsObj = findDetailsImplByDeviceId(device.getId());
					
					if(existingDetailsObj != null && !accStatus.equalsIgnoreCase("00")){
						details = (Details) existingDetailsObj;
						if(sdf.format(currentDate).equalsIgnoreCase(details.getCreatedAt())){
							deleteDetails(details.getId());
							existingDetailsObj = null;
						}
					}
					
					details = new Details();
					
					logger.info("Acc value is " + accStatus);
					if (accStatus.equalsIgnoreCase("00")) {
						if (existingDetailsObj != null) {
							details = (Details) existingDetailsObj;
							if(details.getVehicleStatus().equalsIgnoreCase("00")){
								updateLatLong = false;
							}
							else{
								updateLatLong = true;
								details = new Details();
							}
						}
					}
					if(updateLatLong){
						/**
						 * Setting latitude and longitude values from hex data
						 * Latitude - 22 to 30 and Longitude 30 to 38 
						 */
						String latDecimal = "" + convertToDecimal(request.substring(22, 30));
						float latVal = Float.parseFloat(latDecimal) / 1800000;
						logger.info("Latitude value is " + latVal);
						details.setLatitude(Float.toString(latVal));
						String longDecimal = "" + convertToDecimal(request.substring(30, 38));
						float longVal = Float.parseFloat(longDecimal) / 1800000;
						logger.info("Longtitude value is " + longVal);
						details.setLongtitude(Float.toString(longVal));
						details.setCreatedAt(sdf.format(currentDate));
						//validateBoundaryForVehicle(latVal,longVal,deviceId);
					}
					
					details.setNameOfMaker(startBit);
					details.setVehicleStatus(accStatus);
					String dateAndTime = request.substring(8, 20);
					String date = dateAndTime.substring(0, 6);
					details.setDate(date);
					String time = dateAndTime.substring(6, dateAndTime.length());
					details.setTime(time);
					int speed = convertToDecimal(request.substring(38, 40));
					logger.info("Vehicle speed is " + speed);
					details.setSpeed(Integer.toString(speed));
				}

				if (protocolNumber.equalsIgnoreCase("26")) {
					boolean updateLatLong = true;
					Object existingDetailsObj = findDetailsImplByDeviceId(device.getId());

					if(existingDetailsObj != null){
						details = (Details) existingDetailsObj;
						if(sdf.format(currentDate).equalsIgnoreCase(details.getCreatedAt())){
							delete(existingDetailsObj);
							existingDetailsObj = null;
						}
					}
					
					String binBit = convertToBinary(request.substring(62, 64));
					String accStatus = binBit.substring(1, 2);
					String gpsStatus = binBit.substring(6, 7);
					String sosSwitch = binBit.substring(3, 6);
					
					if (accStatus.equalsIgnoreCase("0") || gpsStatus.equalsIgnoreCase("0")) {
						if (existingDetailsObj != null) {
							details = (Details) existingDetailsObj;
							if(details.getVehicleStatus().equalsIgnoreCase("00")){
								updateLatLong = false;
							}
							else{
								updateLatLong = true;
								details = new Details();
							}
						}
					}
					if(updateLatLong){
						/**
						 * Setting latitude and longitude values from hex data
						 * Latitude - 22 to 30 and Longitude 30 to 38 
						 */
						String latDecimal = "" + convertToDecimal(request.substring(22, 30));
						float latVal = Float.parseFloat(latDecimal) / 1800000;
						details.setLatitude(Float.toString(latVal));
						String longDecimal = "" + convertToDecimal(request.substring(30, 38));
						float longVal = Float.parseFloat(longDecimal) / 1800000;
						details.setLongtitude(Float.toString(longVal));
						details.setCreatedAt(sdf.format(currentDate));
					}
					
					details.setSosSwitch(sosSwitch);
					details.setVehicleStatus("0"+accStatus);
					details.setGpsStatus(gpsStatus);
					
					String dateAndTime = request.substring(8, 20);
					String date = dateAndTime.substring(0, 6);
					details.setDate(date);
					String time = dateAndTime.substring(6, dateAndTime.length());
					details.setTime(time);
					int speed = convertToDecimal(request.substring(38, 40));
					details.setSpeed(Integer.toString(speed));
				}
				details.setTemperatureValue("0");
				details.setFuelLevel("0");
				details.setDevice(device);

				List<ActionMapping> actionObjectList = findActionByDevice(deviceId);
				if (actionObjectList != null) {
					List<ActionMapping> actionMappingListObject = actionObjectList;
					CustamiseAlert custamiseAlert = new CustamiseAlert();
					custamiseAlert.validateDeviceData(details, actionMappingListObject);
				}
				
				detailsImpl.saveDetails(details);
			}
		}
	}

	private void deleteDetails(int id) {
		Details details = (Details) findDetailseById(id);
		delete(details);
	}

	public static String convertToBinary(String hex) {
		return new BigInteger(hex, 16).toString(2);
	}

	private int convertToDecimal(String hex) {
		String digits = "0123456789ABCDEF";
		hex = hex.toUpperCase();
		int val = 0;
		for (int i = 0; i < hex.length(); i++) {
			char c = hex.charAt(i);
			int d = digits.indexOf(c);
			val = 16 * val + d;
		}
		return val;
	}

	@SuppressWarnings("unchecked")
	public Details findDetailsImplByDeviceId(int deviceId) {
		String sql = "select * from details cdhu inner" + " join (SELECT device_id, max(created_at) as latest_timestamp"
				+ " FROM details group by device_id) "
				+ " latest on cdhu.device_id = latest.device_id and cdhu.device_id=" + deviceId
				+ " and cdhu.created_at = latest.latest_timestamp";
		Session session = null;
		Transaction transaction = null;
		Details details = null;
		List<Object[]> object;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			object = (List<Object[]>) query.list();
			if (object != null && object.size() > 0) {
				Object detailsObj = findDetailseById(Integer.parseInt(object.get(0)[0].toString()));
				if (detailsObj != null)
					details = (Details) detailsObj;
			}
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return details;
	}

	public Object findDetailseById(int id) {
		Object deviceObj = unique("from Details where id='" + id + "'");
		return deviceObj;
	}

	public Object findDeviceByName(String deviceCode) {
		Object deviceObj = unique("from Device where deviceType='" + deviceCode + "' and deleted=0");
		return deviceObj;
	}

	@SuppressWarnings("unchecked")
	public List<ActionMapping> findActionByDevice(String deviceCode) {
		List<ActionMapping> actionMappingList = new ArrayList<ActionMapping>();
		Object deviceObject = unique("from DeviceMapping where  device.deviceType='" + deviceCode + "' and deleted=0");
		if (deviceObject != null) {
			DeviceMapping deviceMappingObject = (DeviceMapping) deviceObject;
			Object actionMapVehicleObj = query(
					"from ActionMapVehicle where vehicle.id='" + deviceMappingObject.getVehicle().getId() + "'");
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
		}
		return actionMappingList;
	}

}