package impl;

import org.apache.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.User;
import utils.MD5Algorithm;
import utils.HibernateUtil;

public class LoginValidation {

	private Logger logger = Logger.getLogger(LoginValidation.class);

	public boolean checkUserCredential(String userName, String password) {
		Session session = null;
		Transaction transaction = null;
		boolean result = false;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Object obj = session
					.createQuery("select password from User " + "where userName=:userName and deleted=:deleted")
					.setParameter("userName", userName).setParameter("deleted", 0).uniqueResult();
			if (obj instanceof String) {
				String encryptedPassword = (String) obj;
				result = checkPassword(encryptedPassword, password);
			}
		} catch (Exception e) {
			logger.error("Error while check login validation ",e);
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return result;
	}

	public boolean checkPassword(String password, String enteredPassword) {
		try {
			String toEncrpt = MD5Algorithm.cryptWithMD5(enteredPassword);
			if (password.equals(toEncrpt))
				return true;
		} catch (Exception e) {
			logger.error("Error while checking password. Error is ", e);
		}
		return false;
	}
	
	public User getUserObject(String userName){
		User userObj = null;
		Session session = null;
		Transaction transaction = null;
		try {
			session = HibernateUtil.getSessionFactory().openSession();
			transaction = session.beginTransaction();
			Object result = session
					.createQuery(" from User " + "where userName=:userName and deleted=:deleted")
					.setParameter("userName", userName).setParameter("deleted", 0).uniqueResult();
			if (result != null) {
				userObj = (User) result;
			}
		} catch (Exception e) {
			logger.error("Error while check login validation ",e);
		} finally {
			transaction.commit();
			session.flush();
			session.close();
		}
		return userObj;
	}

}
