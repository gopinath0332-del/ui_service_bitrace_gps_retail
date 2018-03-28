package impl;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.Response;
import model.VehEngineStatus;
import model.Vehicle;
import utils.HibernateUtil;

public class VehicleEngineImpl extends DBImpl {
	
	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

	@SuppressWarnings("unchecked")
	public List<Vehicle> getVehEnglist() {
		Session session = null;
		Transaction transaction = null;
		Object obj = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			 obj = session
					.createQuery("select id, vehicleCode,vehicleNumber,engineStatus from Vehicle"
							+ " where deleted=0 and id in(select vehicle.id from GroupMapDetails)")
					.list();
			
		} catch (Exception e) {
			logger.error("Error while check login validation ",e);
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		if(obj != null){

			return (List<Vehicle>) obj;
			
		}
		return null;
	}
	
	public Response saveVehEngStatus(VehEngineStatus vehEngine) {
		Response response = new Response();
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session
					.createQuery("update Vehicle set engineStatus = :engineStatus where id = :id")
					.setParameter("engineStatus", vehEngine.getEngineStatus())
					.setParameter("id", vehEngine.getVehicle().getId());
			query.executeUpdate();
			
		} catch (Exception e) {
			logger.error("Error while check login validation ",e);
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		
		if (saveDetails(vehEngine))
			response.setResult("Engine Status changed successfully");
		else
			response.setResult("Failed to change Engine Status");
		return response;
	}

	private boolean saveDetails(VehEngineStatus vehEngine) {
		Date date = new Date();
		vehEngine.setDate(sdf.format(date));
		save(vehEngine);
		return true;
	}

}
