package impl;

import java.util.ArrayList;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;

import utils.HibernateUtil;

public class ConsolidatedReportImpl {
	
	private Logger logger = Logger.getLogger(ConsolidatedReportImpl.class);

	@SuppressWarnings("unchecked")
	public List<Object[]> getMovingData(int subGroupId,String startDate,String endDate){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu where "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) and cdhu.speed!=0 and cdhu.veh_status='01' and "+
                     "cdhu.created_at between '"+startDate+"' and '"+endDate+"'";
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
	
	@SuppressWarnings("unchecked")
	public List<Object[]> idleData(int subGroupId,String startDate,String endDate){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu where "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) and cdhu.speed=0 and cdhu.veh_status='01' and "+
                     "cdhu.created_at between '"+startDate+"' and '"+endDate+"'";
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
	
	@SuppressWarnings("unchecked")
	public List<Object[]> stopData(int subGroupId,String startDate,String endDate){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu inner join "+
                     "(SELECT device_id, max(created_at) as latest_timestamp,"+
                     "max(id) as latest_id FROM details group by device_id)  "+
                     "latest on cdhu.device_id = latest.device_id and "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) and cdhu.veh_status='00' and "+
                     "cdhu.created_at between '"+startDate+"' and '"+endDate+"'";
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
	
	@SuppressWarnings("unchecked")
	public List<Object[]> overSpeedData(int subGroupId,String startDate,String endDate){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu where "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) "+
                     "and cdhu.speed_exceeded!=0 and "+
                     "cdhu.created_at between '"+startDate+"' and '"+endDate+"'";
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
	
	@SuppressWarnings("unchecked")
	public List<Object[]> boundaryData(int subGroupId,String startDate,String endDate){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu where "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) "+
                     "and cdhu.boundry_exceeded!=0 and "+
                     "cdhu.created_at between '"+startDate+"' and '"+endDate+"'";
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
	
	@SuppressWarnings("unchecked")
	public List<Object[]> sosData(int subGroupId,String startDate,String endDate){
		String sql = "select cdhu.device_id,cdhu.veh_status,cdhu.speed, "+
                     "cdhu.created_at from details cdhu where "+
                     "cdhu.device_id in  (select device_id from device_map where vech_id in(select "+
                     "vehi_id from group_map_details where group_map_id in(select group_map_id from group_map "+
                     "where sub_group_id =  "+subGroupId+" ))) "+
                     "and cdhu.sos_switch='011' and "+
                     "cdhu.created_at between '"+startDate+"' and '"+endDate+"'";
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