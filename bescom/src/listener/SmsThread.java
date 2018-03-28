package listener;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.apache.log4j.Logger;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import impl.BulkMessageServiceImpl;
import model.MessageStatus;

public class SmsThread extends Thread {

	private Logger logger = Logger.getLogger(SmsThread.class);

	@SuppressWarnings("unchecked")
	public void run() {
		while (true) {
			String sql = "from MessageStatus where  smsStatus = 0";
			Session session = null;
			Transaction transaction = null;
			List<MessageStatus> result = new ArrayList<MessageStatus>();
			try {
				session = utils.HibernateUtil.getSessionFactory().openSession();
				transaction = session.beginTransaction();
				Query query = session.createQuery(sql);
				result = query.list();
				if (!result.isEmpty()) {
					for (MessageStatus messStatus : result) {
						if (sendSms(messStatus.getMobileNumber(), messStatus.getMessage())) {
							messStatus.setSmsStatus(1);
							session.save(messStatus);
						}
					}
				}
			} catch (Exception e) {
				logger.error("Error while executing query : ", e);
				transaction.rollback();
			} finally {
				transaction.commit();
				session.flush();
				session.close();
			}
			try {
				Thread.sleep(1000*60*5);
			} catch (InterruptedException e) {
				logger.error("Error while run sms thread : ", e);
			}
		}
	}

	private boolean sendSms(String mobileNumber, String message) {
		Set<String> mobileNumbers = new HashSet<String>();
		mobileNumbers.add(mobileNumber);
		BulkMessageServiceImpl sendSmsOb = new BulkMessageServiceImpl();
		try {
			String response = sendSmsOb.sendMessage(mobileNumbers, message);
			if(response.contains("Insufficent Balance"))
				return false;
		} catch (Exception e) {
			logger.info("Error while Sending Configuration Message for Device SIM Number", e);
		}
		return true;
	}

}
