package impl;

import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.ActionMapping;
import model.Alert;
import model.AlertType;
import model.Response;
import utils.HibernateUtil;

public class ActionMappingImpl extends DBImpl {

	@SuppressWarnings("unchecked")
	public List<ActionMapping> getMappingList() {

		Object actionListObj = query("from ActionMapping where deleted=0 and subGroup.deleted=0");
		if (actionListObj != null) {
			return (List<ActionMapping>) actionListObj;
		}
		return null;
	}

	@SuppressWarnings("unchecked")
	public List<AlertType> getAlertTypeList() {
		Object actionListObj = query("from AlertType where deleted=0");
		if (actionListObj != null) {
			return (List<AlertType>) actionListObj;
		}
		return null;
	}

	@SuppressWarnings("unchecked")
	public List<Alert> getAlertList() {
		Object actionListObj = query("from Alert where deleted=0");
		if (actionListObj != null) {
			return (List<Alert>) actionListObj;
		}
		return null;
	}

	public Response saveActionMapping(ActionMapping actionMapping) {
		Response response = new Response();
		if (saveDetails(actionMapping)) {
			response.setResult("Action Mapped successfully");
		}
		else
			response.setResult("Failed to Map Action");
		return response;
	}

	private boolean saveDetails(ActionMapping actionMapping) {
		save(actionMapping);
		return true;
	}

	private Response updateDetails(ActionMapping actionMapping) {
		Response response = new Response();
		if (saveDetails(actionMapping)) {
			response.setResult("Action Mapping updated successfully");
		} else
			response.setResult("Failed to update Action Mapping");
		return response;
	}

	public Response updateActionMapping(ActionMapping actionMapping) {
		deleteActionMapping(actionMapping.getActionMapId());
		actionMapping.setActionMapId(0);
		return updateDetails(actionMapping);
	}

	public Response deleteActionMapping(ActionMapping actionMapping) {
		Response response = new Response();
		deleteActionMapping(actionMapping.getActionMapId());
		response.setResult("Action Mapping deleted successfully");
		return response;
	}

	private boolean deleteActionMapping(int actionMapId) {
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update ActionMapping set deleted=1 where actionMapId=" + actionMapId);
			query.executeUpdate();
			query = session.createQuery("delete from ActionMapAction where actionMapId=" + actionMapId);
			query.executeUpdate();
			query = session.createQuery("delete from ActionMapAlert where actionMapId=" + actionMapId);
			query.executeUpdate();
			query = session.createQuery("delete from ActionMapAlertType where actionMapId=" + actionMapId);
			query.executeUpdate();
			query = session.createQuery("delete from ActionMapVehicle where actionMapId=" + actionMapId);
			query.executeUpdate();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return true;
	}

}
