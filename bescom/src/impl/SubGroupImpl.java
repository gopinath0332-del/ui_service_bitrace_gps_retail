package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Group;
import model.GroupMapping;
import model.Response;
import model.SubGroup;
import utils.HibernateUtil;

public class SubGroupImpl extends DBImpl {
	
	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
  
	@SuppressWarnings("unchecked")
	public List<SubGroup> getSubGroupList() {
		Object subGroupListObj = query("from SubGroup where deleted=0 and group.deleted=0");
		if (subGroupListObj != null) {
			return (List<SubGroup>) subGroupListObj;
		}
		return null;
	}
	
	@SuppressWarnings("unchecked")
	public List<SubGroup> getSubGroupForGroup(int id) {
		Object subGroupListObj = query("SELECT id,subGroupName from SubGroup where deleted=0 and group.id="+id);
		if (subGroupListObj != null) {
			return (List<SubGroup>) subGroupListObj;
		}
		return null;
	}
	
	
	public Response saveSubGroup(SubGroup subGroup) {

		Response response = new Response();
		if (!checkAlreadyExists(response,"group.id",subGroup.getGroup().getId(),"subGroupName", subGroup.getSubGroupName(), "Sub Group Name")) {
			return response;
		}
		if (saveDetails(subGroup))
			response.setResult("Sub Group created successfully");
		else
			response.setResult("Failed to create Sub Group");
		return response;
	}

	private boolean saveDetails(SubGroup subGroup) {
		Date date = new Date();
		subGroup.setDate(sdf.format(date));
		save(subGroup);
		return true;
	}
	
	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExists(Response response,String groupColumn,int groupValue,String subGroupColumn, String subGroupValue, String field) {
		Object groupListObj = query("from SubGroup where deleted=0 and "+groupColumn+"='"+groupValue+ "' and "+ subGroupColumn + "='" + subGroupValue + "'");
		if (groupListObj != null) {
			List<Group> groupList = (List<Group>) groupListObj;
			if (!groupList.isEmpty() || groupList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}
	
	public Response updateSubGroup(SubGroup subGroup) {
		Response response = new Response();
		if (!checkAlreadyExistsForUpdate(response, "subGroupName", subGroup.getSubGroupName(), subGroup.getId(), "Sub Group name"))
			return response;
		if (updateDetails(subGroup))
			response.setResult("Sub Group updated successfully");
		else
			response.setResult("Failed to update Sub Group");
		return response;
	}
	
	private boolean updateDetails(SubGroup group) {
		Date date = new Date();
		group.setDate(sdf.format(date));
		update(group);
		return true;
	}

	@SuppressWarnings("unchecked")
	private boolean checkAlreadyExistsForUpdate(Response response, String column, String value, int id, String field) {
		Object groupListObj = query("from SubGroup where deleted=0 and " + column + "='" + value + "' and id!=" + id);
		if (groupListObj != null) {
			List<Group> groupList = (List<Group>) groupListObj;
			if (!groupList.isEmpty() || groupList.size() > 0) {
				response.setResult(field + " already exists");
				return false;
			}
		}
		return true;
	}

	public Response updateDeleteFlag(SubGroup subGroup) {
		Response response = new Response();
		GroupMappingImpl mappingImpl = new GroupMappingImpl();
		GroupMapping groupMapping = mappingImpl.getMappingForGroupId(subGroup.getId());
		if(groupMapping != null){
			mappingImpl.deleteGroupMapping(groupMapping);
		}
		if (deleteGroup(subGroup.getId()))
			response.setResult("Sub Group deleted successfully");
		else
			response.setResult("Failed to delete Sub Group");
		return response;
	}

	private boolean deleteGroup(int groupId) {
		boolean status = false;
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery("update SubGroup set deleted=1 where id=" + groupId);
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
	
	@SuppressWarnings("unchecked")
	public void deleteSubGroupForGroup(int id) {
		Object subGroupListObj = query("from SubGroup where deleted=0 and group.id="+id);
		if (subGroupListObj != null) {
			List<SubGroup> subGroupList = (List<SubGroup>) subGroupListObj;
			for(SubGroup subGroup: subGroupList){
				updateDeleteFlag(subGroup);
			}
		}
	}

}