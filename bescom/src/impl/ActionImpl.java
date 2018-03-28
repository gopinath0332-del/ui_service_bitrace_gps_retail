package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Action;
import model.Response;
import model.Vehicle;
import utils.HibernateUtil;

public class ActionImpl extends DBImpl {
	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<Action> getActionList() {
		Object actionListObj = query("from Action where deleted=0");
		if (actionListObj != null) {
			return (List<Action>) actionListObj;
		}
		return null;
	}

	public Response saveAction(Action action) {
		Response response = new Response();
		if (!checkAlreadyExists(response, "mobile", action.getMobile(), "Mobile Number")) {
			return response;
		}
		if (!checkAlreadyExists(response, "emailId", action.getEmailId(), "EmailId")) {
			return response;
		}
		if (saveDetails(action))
			response.setResult("Action created successfully");
		else
			response.setResult("Failed to create Action");
		return response;
	}

	private boolean saveDetails(Action action) {
		Date date = new Date();
		action.setDate(sdf.format(date));
		save(action);
		return true;
	}

	private boolean updateDetails(Action action) {
		Date date = new Date();
		action.setDate(sdf.format(date));
		update(action);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, String value, String field) {
		Object actionListObj = query("from Action where deleted=0 and " + column + "='" + value + "'");
		if (actionListObj != null) {
			List<Action> actionList = (List<Action>) actionListObj;
			if (!actionList.isEmpty() || actionList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateAction(Action action) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "mobile", action.getMobile(), action.getId(), "Mobile Number"))
			return response;
		if (!checkAlreadyExistsForUpdate(response, "emailId", action.getEmailId(), action.getId(), "EmailId"))
			return response;
		if (updateDetails(action))
			response.setResult("Action Details updated successfully");
		else
			response.setResult("Failed to update Action Details");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object actionListObj = query("from Action where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (actionListObj != null) {
			List<Vehicle> actionList = (List<Vehicle>) actionListObj;
			if (!actionList.isEmpty() || actionList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(Action action) {
		Response response = new Response();
		if (deleteAction(action.getId()))
			response.setResult("Action deleted successfully");
		else
			response.setResult("Failed to delete Action");
		return response;
	}

	private boolean deleteAction(int actionId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update Action set deleted=1 where id=" + actionId);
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