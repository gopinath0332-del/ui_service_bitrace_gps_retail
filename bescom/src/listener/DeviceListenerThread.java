package listener;

import java.io.IOException;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.SocketTimeoutException;

import org.apache.log4j.Logger;

import config.AppConfig;

public class DeviceListenerThread extends Thread {

	private ServerSocket serverSocket;
	private Logger logger = Logger.getLogger(DeviceListenerThread.class);

	public void run() {
		while (AppConfig.tcpListener) {
			try {
				serverSocket = new ServerSocket(1885);
				Socket socket = null;
				while (true) {
					try {
						logger.info("Waiting for client on port " + serverSocket.getLocalPort() + "...");
						socket = serverSocket.accept();
						logger.info("Just connected to " + socket.getRemoteSocketAddress());
					} catch (IOException e) {
						logger.error("I/O error: ", e);
					}
					new DeviceListener(socket).start();
				}
			} catch (SocketTimeoutException s) {
				logger.error("Error while processing device request ", s);
			} catch (IOException e) {
				logger.error("Error while processing device request ", e);
			} catch (Exception e) {
				logger.error("Error while processing device request ", e);
			} finally {
				if (serverSocket != null & !serverSocket.isClosed()) {
					try {
						logger.error("Finally server socket loop");
						serverSocket.close();
					} catch (IOException e) {
						logger.error("Error while closing server ", e);
					}
				}
			}
		}
	}

}
