package impl;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Properties;

import javax.mail.Message;
import javax.mail.MessagingException;
import javax.mail.PasswordAuthentication;
import javax.mail.Session;
import javax.mail.Transport;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeMessage;

import org.apache.log4j.Logger;

import model.NotificationMessage;

public class SendMail extends DBImpl{

	private static final Logger logger = Logger.getLogger(SendMail.class);

	public void sendMail(String from, String toRecipient, String messageContent, Session session, String subject)
			throws IOException {
		try {
			logger.info("entered into mail");
			Message message = new MimeMessage(session);

			message.setFrom(new InternetAddress(from));

			message.addRecipient(Message.RecipientType.TO, new InternetAddress(toRecipient));

			message.setSubject(subject);

			message.setContent(messageContent, "text/html; charset=utf-8");

			Transport.send(message);

			logger.info("Mail Sent message successfully....");
		} catch (MessagingException mex) {
			mex.printStackTrace();
		}
	}

	private Session getSession(final String from, String domain, final String password) {
		Properties props = new Properties();
		props.put("mail.smtp.host", domain);
		props.put("mail.smtp.socketFactory.port", "465");
		props.put("mail.smtp.socketFactory.class", "javax.net.ssl.SSLSocketFactory");
		props.put("mail.smtp.auth", "true");
		props.put("mail.smtp.port", "465");
		Session session = Session.getDefaultInstance(props, new javax.mail.Authenticator() {
			protected PasswordAuthentication getPasswordAuthentication() {
				return new PasswordAuthentication(from, password);
			}
		});
		return session;
	}

	public void sendNotification(String message, String subject, String email) throws IOException {
		 setAlertNotification(message,email);
		Session session = getSession("spiotsystems@gmail.com", "smtp.gmail.com", "Dec`~MIS17gm");
		sendMail("spiotsystems@gmail.com", email, message, session, subject);
		
	}
	
	public void setAlertNotification(String message,String mobileNumber){
		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
		Date date = new Date();
		NotificationMessage notifyMessage = new NotificationMessage();
		notifyMessage.setNotificationMessage(message);
		notifyMessage.setMobileNumber(mobileNumber);
		notifyMessage.setDate(sdf.format(date));
		notifyMessage.setReadData(0);
		save(notifyMessage);
		
  }
}