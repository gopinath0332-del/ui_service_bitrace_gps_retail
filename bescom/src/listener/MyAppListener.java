package listener;

import java.io.File;

import javax.servlet.ServletContext;
import javax.servlet.ServletContextEvent;
import javax.servlet.ServletContextListener;

import org.apache.log4j.PropertyConfigurator;

import utils.HibernateUtil;

public class MyAppListener implements ServletContextListener {
	
	@Override
	public void contextInitialized(ServletContextEvent event) {
		try{
			ServletContext context = event.getServletContext();
			String log4jConfigFile = context.getInitParameter("log4j-config-location");
			String fullPath = context.getRealPath("") + File.separator + log4jConfigFile;
			PropertyConfigurator.configure(fullPath);
			HibernateUtil.createSessionFactory();
			/*new DeviceListenerThread().start();*/
			MqttListener mqttListener = new MqttListener();
			mqttListener.start();
			new MqttPublisherThread().start();

			SmsThread smsThread = new SmsThread();
			smsThread.start();
			EmailThread emailThread = new EmailThread();
			emailThread.start();
			new BoundaryCheckThread().start(); 

		}
		catch(Exception e){
			e.printStackTrace();
		}
	}
	
	@Override
	public void contextDestroyed(ServletContextEvent event) {
		try{
			/*AppConfig.tcpListener = false;*/
			HibernateUtil.closeSessionFactory();
		}
		catch(Exception e){
			e.printStackTrace();
		}
	}

}
