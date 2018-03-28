package listener;

import java.util.ArrayList;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;

import model.DeviceMapping;
import model.VehEngineStatus;

public class MqttPublisherThread extends Thread {

	private Logger logger = Logger.getLogger(MqttPublisherThread.class);
	
	/*private MqttClient myClient;
	public MqttPublisherThread(MqttClient myClient) {
		this.myClient = myClient;
	}*/

	@SuppressWarnings("unchecked")
	public void run() {
		while (true) {
			String sql = "from VehEngineStatus where sendStatus=0";
			Session session = null;
			Transaction transaction = null;
			List<VehEngineStatus> result = new ArrayList<VehEngineStatus>();
			try {
				session = utils.HibernateUtil.getSessionFactory().openSession();
				transaction = session.beginTransaction();
				Query query = session.createQuery(sql);
				result = query.list();
				for(VehEngineStatus vehEngineStatus: result){
					sql = "from DeviceMapping where vehicle.deleted=0 and deleted=0 and vehicle.id="+vehEngineStatus.getVehicle().getId();
					query = session.createQuery(sql);
					DeviceMapping deviceMapping = (DeviceMapping) query.uniqueResult();
					int status = (vehEngineStatus.getEngineStatus() == 0)? 1:0;
					MqttSend.sendMsg(/*myClient,*/ "+91"+deviceMapping.getDevice().getDeviceMobileNumber()+","+status);
					vehEngineStatus.setSendStatus(1);
					session.save(vehEngineStatus);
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
				Thread.sleep(1000);
			} catch (InterruptedException e) {
				e.printStackTrace();
			}
		}
	}

}