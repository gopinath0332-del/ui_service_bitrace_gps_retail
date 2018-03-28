package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Group;
import model.Response;
import model.VehicleMapping;
import utils.HibernateUtil;

public class VehicleMappingImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<VehicleMapping> getMappingList() {
		Object deviceListObj = query(
				"from VehicleMapping where deleted=0 and vehicle.deleted=0 and employee.deleted=0");
		if (deviceListObj != null) {
			return (List<VehicleMapping>) deviceListObj;
		}
		return null;
	}

	public VehicleMapping getVehicleMapping(int vehicleId) {
		Object deviceListObj = unique("from VehicleMapping where vehicle.id=" + vehicleId + " and deleted=0");
		if (deviceListObj != null) {
			return (VehicleMapping) deviceListObj;
		}
		return null;
	}
	
	public VehicleMapping getVehicleMappingForEmployeeId(int empId) {
		Object deviceListObj = unique("from VehicleMapping where employee.id=" + empId + " and deleted=0");
		if (deviceListObj != null) {
			return (VehicleMapping) deviceListObj;
		}
		return null;
	}

	public Response saveVehicleMapping(VehicleMapping vehicleMapping) {
		Response response = new Response();
		if (!checkAlreadyExists(response, "vehicle.id", vehicleMapping.getVehicle().getId(), "Vehicle")) {
			return response;
		}
		if (!checkAlreadyExists(response, "employee.id", vehicleMapping.getEmployee().getId(), "Employee")) {
			return response;
		}
		if (saveDetails(vehicleMapping)) {
			response.setResult("Employee Mapped successfully");
		} else
			response.setResult("Failed to Map Employee");
		return response;
	}

	private boolean saveDetails(VehicleMapping vehicleMapping) {
		Date date = new Date();
		vehicleMapping.setDate(sdf.format(date));
		save(vehicleMapping);
		return true;
	}

	private boolean updateDetails(VehicleMapping vehicleMapping) {
		Date date = new Date();
		vehicleMapping.setDate(sdf.format(date));
		update(vehicleMapping);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, int id, String field) {
		Object vehicleListObj = query("from VehicleMapping where deleted=0 and " + column + "='" + id + "'");
		if (vehicleListObj != null) {
			List<VehicleMapping> vehicleList = (List<VehicleMapping>) vehicleListObj;
			if (!vehicleList.isEmpty() || vehicleList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateVehicleMapping(VehicleMapping vehicleMapping) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "vehicle.id", vehicleMapping.getVehicle().getId(),
				vehicleMapping.getId(), "Vehicle"))
			return response;
		if (!checkAlreadyExistsForUpdate(response, "employee.id", vehicleMapping.getEmployee().getId(),
				vehicleMapping.getId(), "Employee"))
			return response;
		if (updateDetails(vehicleMapping))
			response.setResult("Employee Mapping  updated successfully");
		else
			response.setResult("Failed to update Employee Mapping");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, int value, int id, String field) {
		Object deviceListObj = query(
				"from VehicleMapping where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (deviceListObj != null) {
			List<Group> deviceList = (List<Group>) deviceListObj;
			if (!deviceList.isEmpty() || deviceList.size() > 0) {
				response.setResult(field + " already mapped");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(VehicleMapping vehicleMapping) {
		Response response = new Response();
		if (deleteDevice(vehicleMapping.getId()))
			response.setResult("Employee Mapping deleted successfully");
		else
			response.setResult("Failed to delete Employee Mapping");
		return response;
	}

	private boolean deleteDevice(int deviceId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update VehicleMapping set deleted=1 where id=" + deviceId);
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
