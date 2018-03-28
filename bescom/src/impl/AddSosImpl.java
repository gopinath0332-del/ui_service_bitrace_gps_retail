package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.AddSos;
import model.ConfigureFeature;
import model.DeviceMapping;
import model.GroupMapDetails;
import model.GroupMapping;
import model.MessageStatus;
import model.Response;
import model.SubGroup;
import model.Vehicle;
import utils.HibernateUtil;

public class AddSosImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<AddSos> getSoslist() {
		Object sosListObj = query("from AddSos where deleted=0 and vehicle.deleted=0"
				+ " and vehicle.id in(select vehicle.id from GroupMapDetails)");
		if (sosListObj != null) {
			return (List<AddSos>) sosListObj;
		}
		return null;
	}

	public SubGroup getSubGroup(int vehicleId) {
		Object groupMapDetailsObj = unique("from GroupMapDetails where vehicle.id=" + vehicleId);
		if (groupMapDetailsObj != null) {
			GroupMapDetails groupMapDetails = (model.GroupMapDetails) groupMapDetailsObj;
			Object groupMapObj = unique(
					"from GroupMapping where deleted=0 and groupMapId=" + groupMapDetails.getGroupMapId());
			if (groupMapObj != null) {
				GroupMapping groupMapping = (model.GroupMapping) groupMapObj;
				return groupMapping.getSubGroup();
			}
		}
		return null;
	}

	public ConfigureFeature getCenterNumber() {
		Object sosListObj = unique("from ConfigureFeature where deleted=0 and name='centerNumber'");
		if (sosListObj != null) {
			return (ConfigureFeature) sosListObj;
		}
		return new ConfigureFeature();
	}

	public Response saveSos(AddSos sos) {
		Response response = new Response();

		if (!checkAlreadyExists(response, "vehicle", sos.getVehicle().getId(), "Vehicle")) {
			return response;
		}

		if (saveDetails(sos))
			response.setResult("SOS number added successfully.");
		else
			response.setResult("Failed to add SOS number");
		return response;
	}

	private boolean saveDetails(AddSos sos) {
		String message = configureMessageFor3Number(sos.getMob1(), sos.getMob2(), sos.getMob3(), sos.getDeleted());
		Date date = new Date();
		sos.setDate(sdf.format(date));
		save(sos);
		String deviceSimNumber = getDeviceSimNumber(sos.getVehicle().getId());
		MessageStatus messStatus = new MessageStatus();
		messStatus.setMessage(message);
		messStatus.setMobileNumber(deviceSimNumber);
		messStatus.setEmailStatus(1);
		save(messStatus);
		return true;

	}

	private String configureMessageFor3Number(String number1, String number2, String number3, int deleted) {
		String message = "";
		if (deleted == 0) {
			message = "SOS,A," + number1 + "," + number2 + "," + number3 + "#";
		}
		if (deleted == 1) {
			message = "SOS,D,1,2,3#";
		}
		return message;
	}

	private String getDeviceSimNumber(int id) {
		Object deviceMapObject = unique("from DeviceMapping where deleted = 0 and vehicle.id = " + id);
		if (deviceMapObject != null) {
			DeviceMapping dMapping = (DeviceMapping) deviceMapObject;
			return dMapping.getDevice().getDeviceMobileNumber();
		}
		return null;

	}

	private boolean updateDetails(AddSos sos) {
		Date date = new Date();
		sos.setDate(sdf.format(date));
		update(sos);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, int id, String field) {
		Object sosListObj = query("from AddSos where deleted=0 and " + column + "='" + id + "'");
		if (sosListObj != null) {
			List<AddSos> sosList = (List<AddSos>) sosListObj;
			if (!sosList.isEmpty() || sosList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateSos(AddSos sosNew) {
		Response response = new Response();
		String addMessage = "";
		String id = Integer.toString(sosNew.getVehicle().getId());

		if (!checkAlreadyExistsForUpdate(response, "vehicle", id, sosNew.getId(), "Vehicle"))
			return response;
		AddSos sosPrev = getPreviousObject(sosNew.getId());

		if (updateDetails(sosNew))
			response.setResult("SOS number updated successfully.");
		else
			response.setResult("Failed to update SOS number");

		if (deleteOldSos(sosPrev)) {
			addMessage = "SOS,A," + sosNew.getMob1() + "," + sosNew.getMob2() + "," + sosNew.getMob3() + "#";
			String deviceSimNumber = getDeviceSimNumber(sosNew.getVehicle().getId());
			MessageStatus messStatus = new MessageStatus();
			messStatus.setMessage(addMessage);
			messStatus.setMobileNumber(deviceSimNumber);
			messStatus.setEmailStatus(1);
			save(messStatus);
		}

		return response;
	}

	public boolean deleteOldSos(AddSos sosPrev) {
		String deleteMessage = "SOS,D,1,2,3#";
		String deviceSimNumber = getDeviceSimNumber(sosPrev.getVehicle().getId());
		MessageStatus messStatus = new MessageStatus();
		messStatus.setMessage(deleteMessage);
		messStatus.setMobileNumber(deviceSimNumber);
		messStatus.setEmailStatus(1);
		save(messStatus);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object actionListObj = query("from AddSos where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (actionListObj != null) {
			List<Vehicle> actionList = (List<Vehicle>) actionListObj;
			if (!actionList.isEmpty() || actionList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	private AddSos getPreviousObject(int sosId) {
		AddSos sosPrev = null;
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Object result = session.createQuery(" from AddSos " + "where id=:userName and deleted=:deleted")
					.setParameter("userName", sosId).setParameter("deleted", 0).uniqueResult();
			if (result != null) {
				sosPrev = (AddSos) result;
			}
		} catch (Exception e) {
			logger.error("Error while check login validation ", e);
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return sosPrev;
	}

	public Response updateDeleteFlag(AddSos sos) {
		Response response = new Response();
		String message = configureMessageFor3Number(sos.getMob1(), sos.getMob2(), sos.getMob3(), sos.getDeleted());

		if (deleteAction(sos.getId()))
			response.setResult("SOS number deleted successfully");
		else
			response.setResult("Failed to delete SOS number");
		String deviceSimNumber = getDeviceSimNumber(sos.getVehicle().getId());
		MessageStatus messStatus = new MessageStatus();
		messStatus.setMessage(message);
		messStatus.setMobileNumber(deviceSimNumber);
		messStatus.setEmailStatus(1);
		save(messStatus);
		return response;
	}

	private boolean deleteAction(int sosId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update AddSos set deleted=1 where id=" + sosId);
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
