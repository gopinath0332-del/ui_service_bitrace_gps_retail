package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Group;
import model.Response;
import utils.HibernateUtil;

public class GroupImpl extends DBImpl {
	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<Group> getGroupList() {
		Object groupListObj = query("from Group where deleted=0");
		if (groupListObj != null) {
			return (List<Group>) groupListObj;
		}
		return null;
	}

	public Response saveGroup(Group group) {
		Response response = new Response();
		if (!checkAlreadyExists(response, "groupName", group.getGroupName(), "Group Name")) {
			return response;
		}
		if (saveDetails(group))
			response.setResult("Group created successfully");
		else
			response.setResult("Failed to create Group");
		return response;
	}

	private boolean saveDetails(Group group) {
		Date date = new Date();
		group.setDate(sdf.format(date));
		save(group);
		return true;
	}

	private boolean updateDetails(Group group) {
		Date date = new Date();
		group.setDate(sdf.format(date));
		update(group);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response, String column, String value, String field) {
		Object groupListObj = query("from Group where deleted=0 and " + column + "='" + value + "'");
		if (groupListObj != null) {
			List<Group> groupList = (List<Group>) groupListObj;
			if (!groupList.isEmpty() || groupList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateGroup(Group group) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "groupName", group.getGroupName(), group.getId(), "Group name"))
			return response;
		if (updateDetails(group))
			response.setResult("Group updated successfully");
		else
			response.setResult("Failed to update Group");
		return response;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object groupListObj = query("from Group where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (groupListObj != null) {
			List<Group> groupList = (List<Group>) groupListObj;
			if (!groupList.isEmpty() || groupList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(Group group) {
		Response response = new Response();
		SubGroupImpl subGroupImpl = new SubGroupImpl();
		subGroupImpl.deleteSubGroupForGroup(group.getId());
		if (deleteGroup(group.getId()))
			response.setResult("Group deleted successfully");
		else
			response.setResult("Failed to delete Group");
		return response;
	}

	private boolean deleteGroup(int groupId) {
		boolean status = false;
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update Group set deleted=1 where id=" + groupId);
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
