package impl;

import java.util.ArrayList;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;

import utils.HibernateUtil;

public class GroupReportImpl {
	
	private Logger logger = Logger.getLogger(GroupReportImpl.class);

	@SuppressWarnings("unchecked")
	public List<Object[]> getGroupData(int subGroupId){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu inner join "+
                     "(SELECT device_id, max(created_at) as latest_timestamp,"+
                     " max(id) as latest_id FROM details group by device_id) "
                     + " latest on cdhu.device_id= latest.device_id and cdhu.created_at=latest_timestamp and  "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) ";
		Session session = null;
		Transaction transaction = null;
		List<Object[]> result = new ArrayList<Object[]>();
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
	
}