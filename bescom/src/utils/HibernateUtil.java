package utils;

import org.apache.log4j.Logger;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {

	
	 private static SessionFactory sessionFactory;
	    private static Logger logger = Logger.getLogger(HibernateUtil.class);
	    
	    public static void createSessionFactory(){
	        try {
	            sessionFactory = new Configuration().configure().buildSessionFactory();
	        } catch (Exception e) {
	        	logger.error("Error while creating session factory : ",e);
	        }
	    }
	    
	    public static SessionFactory getSessionFactory() {
	        return sessionFactory;
	    }
	    
	    public static void closeSessionFactory(){
	    	sessionFactory.close();
	    }
}
