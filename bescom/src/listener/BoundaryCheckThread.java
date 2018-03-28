package listener;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import impl.CustamiseBoundaryAlert;
import model.Boundary;
import model.ConfigureFeature;
import utils.HibernateUtil;

public class BoundaryCheckThread extends Thread {

	private Logger logger = Logger.getLogger(BoundaryCheckThread.class);
	private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
	
	@SuppressWarnings("unchecked")
	public void run(){
		while(true){
			Session session = null;
			Transaction transaction = null;
			try{
				session = HibernateUtil.getSessionFactory().openSession();
				transaction = session.beginTransaction();
				String sqlQuery = "from Boundary where boundarytStatus=1";
				Query query = session.createQuery(sqlQuery);
				List<Boundary> boundaryList= query.list();
				for(Boundary boundary : boundaryList ){
					Date existingRequestTime = sdf.parse(boundary.getCreatedAt());
					Date currentRequestTime = new Date();
					long diff = currentRequestTime.getTime() - existingRequestTime.getTime();
					long diffMinutes = diff / (60 * 1000) % 60;
					long diffHours = diff / (60 * 60 * 1000);
					int diffInDays = (int) ((diff) / (1000 * 60 * 60 * 24));
					int year = (int) ((diff) / (1000 * 60 * 60 * 24 * 365));
					sqlQuery = "from ConfigureFeature where name='INTERVAL'";
					query = session.createQuery(sqlQuery);
					ConfigureFeature configureFeature = (ConfigureFeature) query.uniqueResult();
					long value1 = Long.parseLong(configureFeature.getValue());
					if (diffMinutes >= value1 || diffHours > 0 || diffInDays > 0 || year > 0) {
						logger.info("Time limit exceeded " + diffMinutes + ">=" + value1);
						Date date = new Date();
						CustamiseBoundaryAlert CustamiseBoundaryAlert = new CustamiseBoundaryAlert();
						CustamiseBoundaryAlert.validateDeviceData(boundary.getVehicleCode());
						boundary.setCreatedAt(sdf.format(date));
						session.save(boundary);
					}
				}
			}
			catch(Exception e){
				logger.error("Error whiel check boundary exceed : ", e);
				transaction.rollback();
			} finally {
				transaction.commit();
				session.flush();
				session.close();
			}
			try {
				Thread.sleep(1*60*1000);
			} catch (InterruptedException e) {
				logger.error("Error whiel check boundary exceed :", e);
			}
		}
	}
	
}