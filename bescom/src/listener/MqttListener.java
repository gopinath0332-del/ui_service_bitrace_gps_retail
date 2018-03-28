package listener;

import org.apache.log4j.Logger;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MqttDefaultFilePersistence;

public class MqttListener implements MqttCallback {

	static MqttClient myClient;

	private String BROKER_URL = "tcp://wfm.myvyom.com:1883";
	private String clientID = "localserver";

	static final Boolean subscriber = true;
	static final Boolean publisher = true;
	private Logger logger = Logger.getLogger(MqttListener.class);
	
	@Override
	public void connectionLost(Throwable t) {
		logger.info("Connection lost!");
		try {
			Thread.sleep(1*60*1000);
		} catch (InterruptedException e) {
			logger.error("connectionLost ",e);
		}
		start();
	}
	
	public void start() {
		String tmpDir = System.getProperty("java.io.tmpdir");
	    MqttDefaultFilePersistence dataStore = new MqttDefaultFilePersistence(tmpDir);
		MqttConnectOptions  connOpt = new MqttConnectOptions();
		connOpt.setCleanSession(true);
		connOpt.setKeepAliveInterval(60);
		try {
			myClient = new MqttClient(BROKER_URL, clientID,dataStore);
			myClient.setCallback(this);
			myClient.connect(connOpt);
			logger.info("MQTT Listener : Connected to " + BROKER_URL);
		} catch (MqttException e) {
			logger.error("Error while connecting with mqtt listener : ",e);
		}
		/*if (publisher) {
			new MqttPublisherThread(myClient).start();
		}*/
	}
	
	public void stop(){
		try {
			myClient.disconnect();
			logger.info("MQTT Listener : Disconncted with " + BROKER_URL);
		} catch (Exception e) {
			logger.error("Error while stop mqtt listener : ",e);
		}
	}
	
	@Override
	public void deliveryComplete(IMqttDeliveryToken arg0) {
		try {
			logger.info("Delivery complete : " + new String(arg0.getMessage().getPayload()));
		} catch (MqttException e) {
			logger.error("Error occurred in delivery complete in mqtt listener : ",e);
		}
	}

	@Override
	public void messageArrived(String arg0, MqttMessage arg1) throws Exception {
		
	}

}