package impl;

import java.util.ArrayList;
import java.util.List;

import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.NotificationMessage;
import utils.HibernateUtil;

public class NotificationImpl extends DBImpl {
	
	
	@SuppressWarnings("unchecked")
	public NotificationMessage getNotificationMessage(){
		
		String hql = "from NotificationMessage where readData=0";
		
		Session session = null;
		Transaction transaction = null;
		List<NotificationMessage> result = new ArrayList<NotificationMessage>();
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Query query = session.createQuery(hql);
			result = query.setMaxResults(1).list();
			
			String updatehql = "update NotificationMessage set readData = :data where readData = :value";
		   Query query1 = session.createQuery(updatehql);
		   query1.setParameter("data", 1);
		   query1.setParameter("value", 0);
		   query1.executeUpdate();
		} catch (Exception e) {
			logger.error("Error while executing query : ", e);
			transaction.rollback();
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		if(!result.isEmpty()){
			NotificationMessage notifyMessage = (NotificationMessage)result.get(0);
		return (NotificationMessage) notifyMessage;
		}
             return null;
	}
	public boolean saveSmsNotification(NotificationMessage notificationMessage){
		return save(notificationMessage);
	}
	public boolean updateSmsNotification(NotificationMessage notificationMessage){
		return update(notificationMessage);
	}
	
}
	
	