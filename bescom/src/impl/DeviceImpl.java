package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Group;
import model.Device;
import model.DeviceMapping;
import model.Response;
import utils.HibernateUtil;

public class DeviceImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<Device> getDeviceList() {
		Object deviceListObj = query("from Device where deleted=0");
		if (deviceListObj != null) {
			return (List<Device>) deviceListObj;
		}
		return null;
	}
	
	@SuppressWarnings("unchecked")
	public List<Device> getDeviceListForGroup(int groupId) {
		Object deviceListObj = query("from Device where id in(select device.id from DeviceMapping where vehicle.id in(select "
				+"vehicle.id from GroupMapDetails where groupMapId in(select groupMapId from GroupMapping "
				+"where group.id = "+groupId+")))");
		if (deviceListObj != null) {
			return (List<Device>) deviceListObj;
		}
		return null;
	}
	
	@SuppressWarnings("unchecked")
	public List<Device> getDeviceListForVehicle(int vehicleId) {
		Object deviceListObj = query("from Device where id in(select device.id from DeviceMapping "
					+"where vehicle.id = "+vehicleId+") order by id");
		if (deviceListObj != null) {
			return (List<Device>) deviceListObj;
		}
		return null;
	}
	
	@SuppressWarnings("unchecked")
	public List<Device> getDeviceListForDate(String fromDate, String toDate) {
		//Object deviceListObj = query("select device_id FROM details where created_at BETWEEN '"+ fromDate +"' AND '"+ toDate +"'");
		Object deviceListObj = query("from Device where id in (select distinct device.id from Details where  created_at BETWEEN '"+ fromDate +"' AND '"+ toDate +"' GROUP BY device.id)");
		if (deviceListObj != null) {
			return (List<Device>) deviceListObj;
		}
		return null;
	}

	public Response saveDevice(Device device) {
		Response response = new Response();
		if (!checkAlreadyExists(response, "deviceType", device.getDeviceType(), "Device Id")) {
			return response;
		}
		if (!checkAlreadyExists(response, "deviceMobileNumber", device.getDeviceMobileNumber(),  "SIM number"))
			return response;
		if (saveDetails(device)) {
			response.setResult("Device created successfully");
		} else
			response.setResult("Failed to create Group");
		return response;
	}

	private boolean saveDetails(Device device) {
		Date date = new Date();
		device.setDate(sdf.format(date));
		save(device);
		return true;
	}

	private boolean updateDetails(Device device) {
		Date date = new Date();
		device.setDate(sdf.format(date));
		update(device);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, String value, String field) {
		Object deviceListObj = query("from Device where deleted=0 and " + column + "='" + value + "'");
		if (deviceListObj != null) {
			List<Device> deviceList = (List<Device>) deviceListObj;
			if (!deviceList.isEmpty() || deviceList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateEmployee(Device device) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "deviceType", device.getDeviceType(), device.getId(), "Device Id"))
			return response;
		if (!checkAlreadyExistsForUpdate(response, "deviceMobileNumber", device.getDeviceMobileNumber(), device.getId(), "SIM number"))
			return response;
		if (updateDetails(device))
			response.setResult("Device Details updated successfully");
		else
			response.setResult("Failed to update Device Details");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object deviceListObj = query("from Device where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (deviceListObj != null) {
			List<Group> deviceList = (List<Group>) deviceListObj;
			if (!deviceList.isEmpty() || deviceList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(Device device) {
		Response response = new Response();
		DeviceMappingImpl deviceMappingImpl = new DeviceMappingImpl();
		DeviceMapping deviceMapping = deviceMappingImpl.getDeviceMapping(device.getId());
		if(deviceMapping != null){
			deviceMappingImpl.updateDeleteFlag(deviceMapping);
		}
		if (deleteDevice(device.getId()))
			response.setResult("Device deleted successfully");
		else
			response.setResult("Failed to delete Device");
		return response;
	}

	private boolean deleteDevice(int deviceId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update Device set deleted=1 where id=" + deviceId);
			query.executeUpdate();
			status = true;
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return status;
	}

}