package listener;

import java.util.ArrayList;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import impl.SendMail;
import model.MessageStatus;

public class EmailThread extends Thread {

	private Logger logger = Logger.getLogger(EmailThread.class);

	@SuppressWarnings("unchecked")
	public void run() {
		while (true) {
			String sql = "from MessageStatus where  emailStatus = 0";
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
						if (sendEmail(messStatus.getEmailId(), messStatus.getMessage())) {
							messStatus.setEmailStatus(1);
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
				logger.error("Error while run email thread : ", e);
			}
		}
	}

	private boolean sendEmail(String emailId, String message) {
		SendMail sendMail = new SendMail();
		try {
			sendMail.sendNotification(message, "", emailId);
		} catch (Exception e) {
			logger.error("Error while sending otp in Email : ", e);
		}
		return true;
	}

}
