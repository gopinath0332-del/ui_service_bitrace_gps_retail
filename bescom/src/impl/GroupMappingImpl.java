package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.GroupMapDetails;
import model.GroupMapping;
import model.Response;
import utils.HibernateUtil;

public class GroupMappingImpl extends DBImpl {

	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<GroupMapping> getMappingList() {
		Object deviceListObj = query("from GroupMapping where deleted=0");
		if (deviceListObj != null) {
			return (List<GroupMapping>) deviceListObj;
		}
		return null;
	}

	public Response saveGroupMapping(GroupMapping groupMapping) {
		Response response = new Response();
		Set<GroupMapDetails> groupMapDetailsList = groupMapping.getGroupMapDetails();
		groupMapping.setGroupMapDetails(new HashSet<GroupMapDetails>());
		if (saveDetails(groupMapping)) {
			for (GroupMapDetails groupMapDetails : groupMapDetailsList) {
				groupMapDetails.setGroupMapId(groupMapping.getGroupMapId());
				save(groupMapDetails);
			}
			response.setResult("Group Mapped Successfully");
		} else
			response.setResult("Failed to Map Group");
		return response;
	}

	private boolean saveDetails(GroupMapping groupMapping) {
		Date date = new Date();
		groupMapping.setDate(sdf.format(date));
		save(groupMapping);
		return true;
	}

	private Response updateDetails(GroupMapping groupMapping) {
		Response response = new Response();
		Set<GroupMapDetails> groupMapDetailsList = groupMapping.getGroupMapDetails();
		groupMapping.setGroupMapDetails(new HashSet<GroupMapDetails>());
		if (saveDetails(groupMapping)) {
			for (GroupMapDetails groupMapDetails : groupMapDetailsList) {
				groupMapDetails.setId(0);
				groupMapDetails.setGroupMapId(groupMapping.getGroupMapId());
				save(groupMapDetails);
			}
			response.setResult("Group Mapping Updated Successfully");
		} else
			response.setResult("Failed to update Group Mapping");
		return response;
	}

	public Response updateGroupMapping(GroupMapping groupMapping) {
		deleteGroupMapping(groupMapping.getGroupMapId());
		groupMapping.setGroupMapId(0);
		return updateDetails(groupMapping);
	}

	public Response deleteGroupMapping(GroupMapping groupMapping) {
		Response response = new Response();
		deleteGroupMapping(groupMapping.getGroupMapId());
		response.setResult("Group Mapping Deleted Successfully");
		return response;
	}

	public GroupMapping getMappingForGroupId(int groupId) {
		Object deviceListObj = unique("from GroupMapping where deleted=0 and subGroup.id=" + groupId);
		if (deviceListObj != null) {
			return (GroupMapping) deviceListObj;
		}
		return null;
	}
	
	public void deleteMappingForVehicleId(int vehicleId) {
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("delete from GroupMapDetails where vehicle.id=" + vehicleId);
			query.executeUpdate();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
	}
	
	private boolean deleteGroupMapping(int deviceId) {
		Session session = null;
		Transaction transaction = null;
		boolean status = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update GroupMapping set deleted=1 where groupMapId=" + deviceId);
			query.executeUpdate();
			query = session.createQuery("delete from GroupMapDetails where groupMapId=" + deviceId);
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
