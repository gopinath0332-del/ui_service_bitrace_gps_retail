package impl;

import java.util.Set;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Boundary;
import model.GroupMapDetails;
import model.GroupMapping;
import model.Response;
import utils.HibernateUtil;

public class BoundaryImpl extends DBImpl {

	public Response setBoundaryForVehicle(Boundary boundary) {
		Response response = new Response();
		if (!checkAlreadyExists(response, 
				boundary.getVehicleCode(), "Vehicle Code", boundary)) {
			response = updateDetails(boundary);
			return response;
		} else {
			response = saveDetails(boundary);
			return response;
		}
	}
	
	public Response setBoundaryForSubGroup(Boundary boundary) {
		Response response = new Response();
		Object deviceListObj = unique("from GroupMapping where deleted=0 and "
				+ "subGroup.id=" + boundary.getVehicleCode());
		if (deviceListObj != null) {
			Session session = null;
			Transaction transaction = null;
			try{
				session = HibernateUtil.getSessionFactory().openSession();  
				transaction = session.beginTransaction();
				
				GroupMapping groupMapping = (GroupMapping) deviceListObj;
				Set<GroupMapDetails>  groupMapList = groupMapping.getGroupMapDetails();
				int i = 0;
				for(GroupMapDetails groupMapDetails : groupMapList){
					Query query = session.createQuery("delete from Boundary"
							+ " where vehicleCode="+groupMapDetails.getVehicle().getId());
					query.executeUpdate();
					boundary.setId(0);
					boundary.setVehicleCode(groupMapDetails.getVehicle().getId());
					session.save(boundary);
					if ( i % 40 == 0 ) { 
						session.flush();
				        session.clear();
				    }
				}
			}
			catch(Exception e){
				logger.error("Error while executing query : ",e);
				transaction.rollback();
			}
			finally{
				transaction.commit();
				session.flush();
				session.close();
			}
		}
		response.setResult("Boundary was set successfully");
		return response;
	}
                                                                                                                                                       
	public Object findByVehicleCode(int vehicleCode) {
		return unique("from Boundary where vehicleCode='" + vehicleCode + "'");
	}

	private Response updateDetails(Boundary boundary) {
		Response response = new Response();
		update(boundary);
		response.setResult("Boundary was set successfully");
		return response;
	}

	private Response saveDetails(Boundary boundary) {
		Response response = new Response();
		save(boundary);
		response.setResult("Boundary was set successfully");
		return response;
	}

	private boolean checkAlreadyExists(Response response, int value, 
									String field, Boundary boundary) {
		Object boundaryObj = unique("from Boundary where vehicleCode=" + value);
		Boundary existObject = (Boundary) boundaryObj;
		if (existObject != null) {
			boundary.setId(existObject.getId());
			response.setResult(field + " already exists");
			return false;
		}
		return true;
	}

	public Boundary getBoundaryDetailsForVehicle(int vehicleId) {
		String vehicleCode = Integer.toString(vehicleId);
		Object boundaryObj = unique("from Boundary where vehicleCode=" + vehicleCode);
		Boundary existObject = (Boundary) boundaryObj;
		if (existObject != null)
			return existObject;
		else
			return null;
	}

}