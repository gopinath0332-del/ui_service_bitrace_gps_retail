package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Device;
import model.DeviceMapping;
import model.Response;
import model.Vehicle;
import model.VehicleMapping;
import utils.HibernateUtil;

public class VehicleImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<Vehicle> getVehicleList() {
		Object vehicleListObj = query("from Vehicle where deleted=0");
		if (vehicleListObj != null) {
			return (List<Vehicle>) vehicleListObj;
		}
		return null;
	}

	@SuppressWarnings("unchecked")
	public List<Vehicle> getVehicleListForGroupMapping() {
		Object vehicleListObj = query("from Vehicle where deleted=0 and id not in (select vehicle.id from GroupMapDetails)");
		if (vehicleListObj != null) {
			return (List<Vehicle>) vehicleListObj;
		}
		return null;
	}
	
	@SuppressWarnings("unchecked")
	public List<Vehicle> getVehicleListForSubGroup(int groupMapId) {
		Object vehicleListObj = query("from Vehicle where deleted=0 and id in (select vehicle.id from "
				+ "GroupMapDetails where groupMapId ="+ groupMapId +")");
		if (vehicleListObj != null) {
			return (List<Vehicle>) vehicleListObj;
		}
		return null;
	}
	
	public Response saveVehicle(Vehicle vehicle) {

		Response response = new Response();
		if (!checkAlreadyExists(response, "vehicleNumber", vehicle.getVehicleNumber(), "Vehicle Number")) {
			return response;
		}
		if (saveDetails(vehicle))
			response.setResult("Vehicle created successfully");
		else
			response.setResult("Failed to create Vehicle");
		return response;
	}

	private boolean saveDetails(Vehicle vehicle) {
		Date date = new Date();
		vehicle.setDate(sdf.format(date));
		save(vehicle);
		return true;
	}

	private boolean updateDetails(Vehicle vehicle) {
		Date date = new Date();
		vehicle.setDate(sdf.format(date));
		update(vehicle);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, String value, String field) {

		Object vehicleListObj = query("from Vehicle where deleted=0 and " + column + "='" + value + "'");
		if (vehicleListObj != null) {
			List<Device> vehicleList = (List<Device>) vehicleListObj;
			if (!vehicleList.isEmpty() || vehicleList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateVehicle(Vehicle vehicle) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "vehicleNumber", vehicle.getVehicleNumber(), vehicle.getId(),
				"Vehicle Number"))
			return response;

		if (updateDetails(vehicle))
			response.setResult("Vehicle Details updated successfully");
		else
			response.setResult("Failed to update Vehicle Details");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {

		Object vehicleListObj = query("from Vehicle where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (vehicleListObj != null) {
			List<Vehicle> vehicleList = (List<Vehicle>) vehicleListObj;
			if (!vehicleList.isEmpty() || vehicleList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(Vehicle vehicle) {
		Response response = new Response();
		VehicleMappingImpl vehicleMappingImpl = new VehicleMappingImpl();
		VehicleMapping vehicleMapping = vehicleMappingImpl.getVehicleMapping(vehicle.getId());
		if(vehicleMapping != null){
			vehicleMappingImpl.updateDeleteFlag(vehicleMapping);
		}
		DeviceMappingImpl deviceMappingImpl = new DeviceMappingImpl();
		DeviceMapping deviceMapping = deviceMappingImpl.getDeviceMappingForVehicle(vehicle.getId());
		if(deviceMapping != null){
			deviceMappingImpl.updateDeleteFlag(deviceMapping);
		}
		GroupMappingImpl mappingImpl = new GroupMappingImpl();
		mappingImpl.deleteMappingForVehicleId(vehicle.getId());
		if (deleteVehicle(vehicle.getId()))
			response.setResult("Vehicle deleted successfully");
		else
			response.setResult("Failed to delete Vehicle");
		return response;
	}

	private boolean deleteVehicle(int vehicleId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update Vehicle set deleted=1 where id=" + vehicleId);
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