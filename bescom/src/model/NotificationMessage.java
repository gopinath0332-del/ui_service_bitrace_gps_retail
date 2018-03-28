package model;

public class NotificationMessage {
	
	private int id;
	private String notificationMessage;
	private String mobileNumber;
	private int readData;
	private String date;
	
	
	public String getNotificationMessage() {
		return notificationMessage;
	}
	public void setNotificationMessage(String notificationMessage) {
		this.notificationMessage = notificationMessage;
	}
	public String getMobileNumber() {
		return mobileNumber;
	}
	public void setMobileNumber(String mobileNumber) {
		this.mobileNumber = mobileNumber;
	}
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getDate() {
		return date;
	}
	public void setDate(String date) {
		this.date = date;
	}
	public int getReadData() {
		return readData;
	}
	public void setReadData(int readData) {
		this.readData = readData;
	}
	

}
