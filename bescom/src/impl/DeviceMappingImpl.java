package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.DeviceMapping;
import model.Group;
import model.Response;
import utils.HibernateUtil;

public class DeviceMappingImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<DeviceMapping> getMappingList() {
		Object deviceListObj = query("from DeviceMapping where deleted=0 and device.deleted=0 and vehicle.deleted=0");
		if (deviceListObj != null) {
			return (List<DeviceMapping>) deviceListObj;
		}
		return null;
	}

	public DeviceMapping getDeviceMapping(int deviceId) {
		Object deviceListObj = unique("from DeviceMapping where device.id=" + deviceId + " and deleted=0");
		if (deviceListObj != null) {
			return (DeviceMapping) deviceListObj;
		}
		return null;
	}
	
	public DeviceMapping getDeviceMappingForVehicle(int vehicleId) {
		Object deviceListObj = unique("from DeviceMapping where vehicle.id=" + vehicleId + " and deleted=0");
		if (deviceListObj != null) {
			return (DeviceMapping) deviceListObj;
		}
		return null;
	}

	public Response saveDeviceMapping(DeviceMapping deviceMapping) {
		Response response = new Response();
		if (!checkAlreadyExists(response, "device.id", deviceMapping.getDevice().getId(), "Device")) {
			return response;
		}
		if (!checkAlreadyExists(response, "vehicle.id", deviceMapping.getVehicle().getId(), "Vehicle")) {
			return response;
		}
		if (saveDetails(deviceMapping)) {
			response.setResult("Vehicle Mapped successfully");
		} else
			response.setResult("Failed to Map Vehicle");
		return response;
	}

	private boolean saveDetails(DeviceMapping deviceMapping) {
		Date date = new Date();
		deviceMapping.setDate(sdf.format(date));
		save(deviceMapping);
		return true;
	}

	private boolean updateDetails(DeviceMapping deviceMapping) {
		Date date = new Date();
		deviceMapping.setDate(sdf.format(date));
		update(deviceMapping);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, int id, String field) {
		Object deviceListObj = query("from DeviceMapping where deleted=0 and " + column + "='" + id + "'");
		if (deviceListObj != null) {
			List<DeviceMapping> deviceList = (List<DeviceMapping>) deviceListObj;
			if (!deviceList.isEmpty() || deviceList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeviceMapping(DeviceMapping deviceMapping) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "device.id", deviceMapping.getDevice().getId(),
				deviceMapping.getId(), "Device"))
			return response;

		if (!checkAlreadyExistsForUpdate(response, "vehicle.id", deviceMapping.getVehicle().getId(),
				deviceMapping.getId(), "Vehicle"))
			return response;

		if (updateDetails(deviceMapping))
			response.setResult("Vehicle Mapping updated successfully");
		else
			response.setResult("Failed to update Vehicle Mapping");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, int value, int id, String field) {
		Object deviceListObj = query(
				"from DeviceMapping where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (deviceListObj != null) {
			List<Group> deviceList = (List<Group>) deviceListObj;
			if (!deviceList.isEmpty() || deviceList.size() > 0) {
				response.setResult(field + " already mapped");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(DeviceMapping deviceMapping) {
		Response response = new Response();		
		if (deleteDevice(deviceMapping.getId()))
			response.setResult("Vehicle Mapping deleted successfully");
		else
			response.setResult("Failed to delete Vehicle mapping");
		return response;
	}

	private boolean deleteDevice(int deviceId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update DeviceMapping set deleted=1 where id=" + deviceId);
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