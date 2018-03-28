package listener;

import org.apache.log4j.Logger;
import org.eclipse.paho.client.mqttv3.MqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.MqttTopic;

public class MqttSend {

	private static Logger logger = Logger.getLogger(MqttSend.class);
	
	public static void sendMsg(/*MqttClient myClient,*/String msg){
		int pubQoS = 0;
		MqttTopic mqttTopic = MqttListener.myClient.getTopic("bitrace/relay");
		MqttMessage message = new MqttMessage(msg.getBytes());
		message.setQos(pubQoS);
		message.setRetained(false);
		System.out.println("Publishing to topic rooster/"+mqttTopic+" qos " + pubQoS);
		MqttDeliveryToken token = null;
		try {
			token = mqttTopic.publish(message);
			token.waitForCompletion();
		} catch (Exception e) {
			logger.error("Error while send mqtt messages ",e);
		}
	}
	
}