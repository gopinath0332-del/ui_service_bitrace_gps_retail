package listener;

import java.io.DataInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.Socket;

import org.apache.log4j.Logger;

import impl.RequestProcessing;

public class DeviceListener extends Thread {


	private RequestProcessing requestProcessing = new RequestProcessing();
	protected Socket socket;
	private Logger logger = Logger.getLogger(DeviceListener.class);

	public DeviceListener(Socket clientSocket) {
		this.socket = clientSocket;
	}

	public void run() {
		try{
			String deviceId = "";
			byte[] data = new byte[1024];
			logger.info("Just connected to " + socket.getRemoteSocketAddress());
			DataInputStream in = new DataInputStream(socket.getInputStream());
			int c = 0;
			int length = 0;
			String lastData = "";
			StringBuilder sb1 = new StringBuilder();
			while ((c = in.read()) != -1) {
				try{
					data[length] = (byte) c;
					length++;
					String currentData = String.format("%02X", (byte) c);
					sb1.append(currentData);
					if(lastData.equalsIgnoreCase("0d") && currentData.equalsIgnoreCase("0a")){
						if(sb1.substring(6,8).equalsIgnoreCase("01") || sb1.substring(6,8).equalsIgnoreCase("13")){
							if(sb1.substring(6,8).equalsIgnoreCase("01")){
								deviceId = sb1.substring(8,24);
							}
							NewClass cl = new NewClass();
							byte[] t = new byte[4];
							byte[] f = new byte[10];
							t[0] = 0x05;
							t[1] = data[3];
							t[2] = data[data[2] - 6 + 5];
							t[3] = data[data[2] - 5 + 5];
							cl.set(t);
							short x = cl.get();
							f[0] = 0x78;
							f[1] = 0x78;
							f[2] = 0x05;
							f[3] = data[3];
							f[4] = data[data[2] - 6 + 5];
							f[5] = data[data[2] - 5 + 5];
							f[6] = (byte) ((x >> 8) & 0xff);
							f[7] = (byte) (x & 0xff);
							f[8] = 0x0d;
							f[9] = 0x0a;
							OutputStream os = socket.getOutputStream();
							os.write(f);
							os.flush();
						}
						else if(sb1.substring(6,8).equalsIgnoreCase("22") || sb1.substring(6,8).equalsIgnoreCase("26")){
							requestProcessing.requestSplit(sb1.toString(), deviceId);
						}
						sb1 = new StringBuilder();
						length = 0;
						data = new byte[1024];
					}
					lastData = currentData;
				}
				catch(Exception e){
					logger.error("Error while listening data ", e);
					length = 0;
					sb1 = new StringBuilder();
					data = new byte[1024];
				}
			}
		}
		catch (IOException e) {
			logger.error("Error while listening data ", e);
		}
	}
}
