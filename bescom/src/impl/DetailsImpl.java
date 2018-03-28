package impl;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.AlarmCounts;
import model.Details;
import model.Device;
import model.Response;
import utils.HibernateUtil;

public class DetailsImpl extends DBImpl {

	@SuppressWarnings("unchecked")
	public List<Details> getDetailsList() {
		Object detailsListObj = query("from Details ");
		if (detailsListObj != null) {
			return (List<Details>) detailsListObj;
		}
		return null;
	}

	@SuppressWarnings("unchecked")
	public List<Details> getTrackListForVehicle1(int vehicleId) {
		String sql = "select cdhu.device_id,cdhu.latitude,cdhu.longtitude,cdhu.speed,"
				+ "cdhu.created_at,cdhu.veh_status,vehdet.vech_id,vehdet.vech_number,"
				+ "empdet.emp_name,devdet.device_mobile_number,sg.sub_group_name,gr.group_name from details cdhu inner" 
				+ " join (SELECT device_id, max(created_at) as latest_timestamp,max(id) as latest_id "
				+ " FROM details group by device_id) " + " latest on cdhu.device_id= latest.device_id and "
				+ "cdhu.created_at = latest.latest_timestamp and cdhu.id = latest.latest_id and cdhu.device_id in"
				+ "(select device_id from device_map where vech_id=" + vehicleId + ") "
				+ "inner join device_map devmap on devmap.device_id= cdhu.device_id "
				+ "inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "
				+ "inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "
				+ "inner join emp_details empdet on vehmap.emp_id = empdet.emp_id and empdet.deleted !=1 "
				+ "inner join device_details devdet on devdet.device_id = cdhu.device_id and devdet.deleted !=1 "
				+ "inner join group_map_details gmd on gmd.vehi_id = vehdet.vech_id "
				+ "inner join group_map gm on gm.group_map_id = gmd.group_map_id and gm.deleted !=1 "
				+ "inner join sub_group1 sg on sg.id = gm.sub_group_id and sg.deleted!=1 "
				+ "inner join group1 gr on gr.group_id = sg.group_id and gr.deleted != 1";
		Session session = null;
		Transaction transaction = null;
		List<Details> result = new ArrayList<Details>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = query.list();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	public Object[] getTrackList1DetailsVeh(int vehicleId) {
		String sql = "select cdhu.device_id,vehdet.vech_id,vehdet.vech_number,"+
				"empdet.emp_name,devdet.device_mobile_number,"+
				"sg.sub_group_name,gr.group_name from device_details cdhu "+
				"inner join device_map devmap on devmap.device_id= cdhu.device_id "+
				"inner join vehicle_details vehdet ON "
				+ "devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 and vehdet.vech_id=" + vehicleId + " "+
				"inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "+
				"inner join emp_details empdet on vehmap.emp_id = empdet.emp_id and empdet.deleted !=1 "+
				"inner join device_details devdet on devdet.device_id = cdhu.device_id and devdet.deleted !=1 "+
				"inner join group_map_details gmd on gmd.vehi_id = vehdet.vech_id "+
				"inner join group_map gm on gm.group_map_id = gmd.group_map_id and gm.deleted !=1 "+
				"inner join sub_group1 sg on sg.id = gm.sub_group_id and sg.deleted!=1 "+
				"inner join group1 gr on gr.group_id = sg.group_id and gr.deleted != 1";
		Session session = null;
		Transaction transaction = null;
		Object[] result = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = (Object[]) query.uniqueResult();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	@SuppressWarnings("unchecked")
	public List<Details> getTrackList1LatLongVeh(int deviceId) {
		String sql = "select cdhu.device_id,cdhu.latitude,cdhu.longtitude,cdhu.speed,"
				+ "cdhu.created_at,cdhu.veh_status"
				+ " from details cdhu inner" 
				+ " join (SELECT device_id, max(created_at) "
				+ "as latest_timestamp,max(id) as latest_id "
				+ " FROM details group by device_id) "
				+ " latest on cdhu.device_id= latest.device_id and "
				+ "cdhu.created_at = latest.latest_timestamp "
				+ "and cdhu.id = latest.latest_id and cdhu.device_id=" + deviceId + "";
		Session session = null;
		Transaction transaction = null;
		List<Details> result = new ArrayList<Details>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = query.list();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	@SuppressWarnings("unchecked")
	public List<Details> getTrackListLiveTracking(int deviceId,String timeStamp) {
		String sql = "select cdhu.device_id,cdhu.latitude,cdhu.longtitude,cdhu.speed,"
						+"cdhu.created_at,cdhu.veh_status "
						 +" from details cdhu where cdhu.device_id="+deviceId+" and "
						 + "created_at >= '"+timeStamp+"' order by "
						 +"id desc limit 1";
		Session session = null;
		Transaction transaction = null;
		List<Details> result = new ArrayList<Details>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = query.list();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	@SuppressWarnings("unchecked")
	public List<Details> getTrackList1() {
		String sql = "select cdhu.device_id,cdhu.latitude,cdhu.longtitude,cdhu.speed,"
				+ "cdhu.created_at,cdhu.veh_status,vehdet.vech_id,vehdet.vech_number,"
				+ "empdet.emp_name,devdet.device_mobile_number,sg.sub_group_name,gr.group_name from details cdhu inner" 
				+ " join (SELECT device_id, max(created_at) "
				+ "as latest_timestamp,max(id) as latest_id "
				+ " FROM details group by device_id) "
				+ " latest on cdhu.device_id= latest.device_id and "
				+ "cdhu.created_at = latest.latest_timestamp and cdhu.id = latest.latest_id "
				+ "inner join device_map devmap on devmap.device_id= cdhu.device_id "
				+ "inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "
				+ "inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "
				+ "inner join emp_details empdet on vehmap.emp_id = empdet.emp_id and empdet.deleted !=1 "
				+ "inner join device_details devdet on devdet.device_id = cdhu.device_id and devdet.deleted !=1 "
				+ "inner join group_map_details gmd on gmd.vehi_id = vehdet.vech_id "
				+ "inner join group_map gm on gm.group_map_id = gmd.group_map_id and gm.deleted !=1 "
				+ "inner join sub_group1 sg on sg.id = gm.sub_group_id and sg.deleted!=1 "
				+ "inner join group1 gr on gr.group_id = sg.group_id and gr.deleted != 1";
		Session session = null;
		Transaction transaction = null;
		List<Details> result = new ArrayList<Details>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = query.list();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	@SuppressWarnings("unchecked")
	public List<Details> getTrackList1LatLong() {
		String sql = "select cdhu.device_id,cdhu.latitude,cdhu.longtitude,cdhu.speed,"
				+ "cdhu.created_at,cdhu.veh_status"
				+ " from details cdhu inner" 
				+ " join (SELECT device_id, max(created_at) "
				+ "as latest_timestamp,max(id) as latest_id "
				+ " FROM details group by device_id) "
				+ " latest on cdhu.device_id= latest.device_id and "
				+ "cdhu.created_at = latest.latest_timestamp and cdhu.id = latest.latest_id ";
		Session session = null;
		Transaction transaction = null;
		List<Details> result = new ArrayList<Details>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			result = query.list();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	@SuppressWarnings("unchecked")
	public Map<Object,Object[]> getTrackList1Details() {
		String sql = "select cdhu.device_id,vehdet.vech_id,vehdet.vech_number,"+
				"empdet.emp_name,devdet.device_mobile_number,"+
				"sg.sub_group_name,gr.group_name from device_details cdhu "+
				"inner join device_map devmap on devmap.device_id= cdhu.device_id "+
				"inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "+
				"inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "+
				"inner join emp_details empdet on vehmap.emp_id = empdet.emp_id and empdet.deleted !=1 "+
				"inner join device_details devdet on devdet.device_id = cdhu.device_id and devdet.deleted !=1 "+
				"inner join group_map_details gmd on gmd.vehi_id = vehdet.vech_id "+
				"inner join group_map gm on gm.group_map_id = gmd.group_map_id and gm.deleted !=1 "+
				"inner join sub_group1 sg on sg.id = gm.sub_group_id and sg.deleted!=1 "+
				"inner join group1 gr on gr.group_id = sg.group_id and gr.deleted != 1";
		Session session = null;
		Transaction transaction = null;
		Map<Object,Object[]> result = new HashMap<Object,Object[]>();
		List<Object[]> queryList = new ArrayList<Object[]>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			queryList = query.list();
			for(Object[] objects : queryList){
				result.put(objects[0], objects);
			}
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
	
	@SuppressWarnings("unchecked")
	public Map<Object,Object[]> getVehicleDetailsForReport() {
		String sql = "select cdhu.device_id,vehdet.vech_code,vehdet.vech_number,"+
				"empdet.emp_name,devdet.device_mobile_number,"+
				"sg.sub_group_name,gr.group_name from device_details cdhu "+
				"inner join device_map devmap on devmap.device_id= cdhu.device_id "+
				"inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "+
				"inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "+
				"inner join emp_details empdet on vehmap.emp_id = empdet.emp_id and empdet.deleted !=1 "+
				"inner join device_details devdet on devdet.device_id = cdhu.device_id and devdet.deleted !=1 "+
				"inner join group_map_details gmd on gmd.vehi_id = vehdet.vech_id "+
				"inner join group_map gm on gm.group_map_id = gmd.group_map_id and gm.deleted !=1 "+
				"inner join sub_group1 sg on sg.id = gm.sub_group_id and sg.deleted!=1 "+
				"inner join group1 gr on gr.group_id = sg.group_id and gr.deleted != 1";
		Session session = null;
		Transaction transaction = null;
		Map<Object,Object[]> result = new HashMap<Object,Object[]>();
		List<Object[]> queryList = new ArrayList<Object[]>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			SQLQuery query = session.createSQLQuery(sql);
			queryList = query.list();
			for(Object[] objects : queryList){
				result.put(objects[0], objects);
			}
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}

	public Response saveDetails(Details details) {
		Response response = new Response();
		if (update(details)) {
			response.setResult("Details saved successfully.");
		}
		return response;
	}

	@SuppressWarnings("unchecked")
	public List<List<Details>> getTraceListForVehicle(int vehicleId, String fromDate, String toDate) {
		List<List<Details>> detailsList = new ArrayList<List<Details>>();
		List<Device> deviceList = new DeviceImpl().getDeviceListForVehicle(vehicleId);
		if (deviceList != null) {
			Session session = null;
			Transaction transaction = null;
			try {
				session = HibernateUtil.getSessionFactory().openSession();
				transaction = session.beginTransaction();
				for (Device device : deviceList) {
					String sql = "select device_id,latitude,longtitude,created_at from details where created_at BETWEEN '" + fromDate + "' AND '" + toDate
							+ "' AND device_id=" + device.getId() + " order by created_at";
					List<Details> result = new ArrayList<Details>();
					SQLQuery query = session.createSQLQuery(sql);
					result = query.list();
					detailsList.add(result);
				}
			} catch (Exception e) {
				logger.error("Error while executing query : ", e);
				transaction.rollback();
			} finally {
				transaction.commit();
				session.flush();
				session.close();
			}
		}
		return detailsList;
	}

	public AlarmCounts getAlarmCount() {
		AlarmCounts alarmCounts = new AlarmCounts();
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			String sql = "select * from details cdhu inner join (SELECT device_id, max(created_at) as latest_timestamp,"
					+ "max(id) as latest_id FROM details group by device_id)  latest on cdhu.device_id= latest.device_id and "
					+ "cdhu.created_at = latest.latest_timestamp and cdhu.id = latest.latest_id "
					+ "inner join device_map devmap on devmap.device_id= cdhu.device_id "
					+ "inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "
					+ "inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "
					+ "inner join emp_details empdet on vehmap.emp_id = empdet.emp_id  and cdhu.speed_exceeded = 1";
			SQLQuery query = session.createSQLQuery(sql);
			alarmCounts.setSpeedCount(query.list().size());
			sql = "select * from details cdhu inner join (SELECT device_id, max(created_at) as latest_timestamp,"
					+ "max(id) as latest_id FROM details group by device_id)  latest on cdhu.device_id= latest.device_id and "
					+ "cdhu.created_at = latest.latest_timestamp and cdhu.id = latest.latest_id "
					+ "inner join device_map devmap on devmap.device_id= cdhu.device_id "
					+ "inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "
					+ "inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "
					+ "inner join emp_details empdet on vehmap.emp_id = empdet.emp_id  and cdhu.boundry_exceeded = 1";
			query = session.createSQLQuery(sql);
			alarmCounts.setBoundaryCount(query.list().size());
			sql = "select * from details cdhu inner join (SELECT device_id, max(created_at) as latest_timestamp,"
					+ "max(id) as latest_id FROM details group by device_id)  latest on cdhu.device_id= latest.device_id and "
					+ "cdhu.created_at = latest.latest_timestamp and cdhu.id = latest.latest_id "
					+ "inner join device_map devmap on devmap.device_id= cdhu.device_id "
					+ "inner join vehicle_details vehdet ON devmap.vech_id = vehdet.vech_id and vehdet.deleted !=1 "
					+ "inner join vehicle_map vehmap on vehdet.vech_id = vehmap.vech_id "
					+ "inner join emp_details empdet on vehmap.emp_id = empdet.emp_id  and cdhu.sos_switch='011'";
			query = session.createSQLQuery(sql);
			alarmCounts.setSosCount(query.list().size());
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return alarmCounts;
	}

}