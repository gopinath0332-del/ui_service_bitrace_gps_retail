package impl;

import org.apache.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;

import utils.HibernateUtil;

public class DBImpl {
	
	Logger logger = Logger.getLogger(DBImpl.class);
	
	
	public boolean save(Object object){
		return (boolean) process(object,"save");
	}
	
	public Object unique(Object object){
		return process(object,"unique");
	}
	
	public boolean update(Object object){
		return (boolean) process(object,"update");
	}
	
	public boolean delete(Object object){
		return (boolean) process(object,"delete");
	}
	
	public Object query(Object object){
		return process(object,"query");
	}
	
	
	private Object process(Object object,String operation){
		Session session = null;
		Transaction transaction = null;
		Object result = true;
		try{
			session = HibernateUtil.getSessionFactory().openSession();  
			transaction = session.beginTransaction();
			if(operation.equals("save"))
				session.save(object);
			else if(operation.equals("update"))
				session.saveOrUpdate(object);
			else if(operation.equals("delete"))
				session.delete(object);
			else if(operation.equals("query"))
				result = session.createQuery((String) object).list();
			else if(operation.equals("unique"))
				result = session.createQuery((String) object).uniqueResult();
		}
		catch(Exception e){
			logger.error("Error while executing query : ",e);
			result = false;
			transaction.rollback();
		}
		finally{
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}
}
