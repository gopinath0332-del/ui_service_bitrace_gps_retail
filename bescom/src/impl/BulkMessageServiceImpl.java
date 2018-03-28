package impl;

import java.io.BufferedReader;
import java.io.DataOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Set;

import org.apache.log4j.Logger;

import model.NotificationMessage;

public class BulkMessageServiceImpl extends DBImpl{

	private Logger logger = Logger.getLogger(BulkMessageServiceImpl.class);
	private static final String SMS_PROVIDER_URL="http://103.15.179.45:8085/MessagingGateway/SendTransSMS?";
	private static final String USERNAME ="spiot";
	private static final String PASSWORD ="spiot@2016";
	private static final String SENDER_ID="SPIOTS";

	public String sendMessage(Set<String> mobileNumbers, String message) throws Exception {
		
		StringBuffer response = null;
		for(String mobileNumber : mobileNumbers) {
			String content ="Username="+USERNAME+"&"
					+ "Password="+PASSWORD+"&MessageType=txt&"
					+ "Mobile=91"+mobileNumber+"&"
					+ "SenderID="+SENDER_ID+"&"
					+ "Message="+message;
		    URL url;
		    HttpURLConnection connection = null;  
		    try {
		      url = new URL(SMS_PROVIDER_URL); 	
		      connection = (HttpURLConnection) url.openConnection();
		      connection.setRequestMethod("GET");
		      connection.setRequestProperty("Content-Length", Integer.toString(content.getBytes().length));
		      connection.setRequestProperty("Content-Language", "en-US");  
		      connection.setUseCaches (false);
		      connection.setDoInput(true);
		      connection.setDoOutput(true);

		      //Send request
		      DataOutputStream wr = new DataOutputStream (connection.getOutputStream());
		      wr.writeBytes (content);
		      wr.flush ();
		      wr.close ();

		      //Get Response	
		      InputStream is = connection.getInputStream();
		      BufferedReader bf = new BufferedReader(new InputStreamReader(is));
		      String line;
		      response = new StringBuffer();
		      //TODO change this logic to latest http accessing method
		      while((line = bf.readLine()) != null) {
		        response.append(line);
		        response.append('\r');
		      }
		      bf.close();
		    } finally {
		    	logger.info("STATUS-->Message sent to " + mobileNumber + " - content " + message + " Response from SMS provider -" + response);
			    if(connection != null) {
			    	connection.disconnect(); 
			    }
			    setAlertNotification(message,mobileNumber);  
		    }
		}
		
	    return response.toString();
	}
	
		public void setAlertNotification(String message,String mobileNumber){
			
			NotificationMessage notifyMessage = new NotificationMessage();
			notifyMessage.setNotificationMessage(message);
			notifyMessage.setMobileNumber(mobileNumber);
			save(notifyMessage);
			
	  }
		
}
