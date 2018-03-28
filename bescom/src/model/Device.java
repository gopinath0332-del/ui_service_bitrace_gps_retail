package model;

public class Device {

	private int id;
	private String deviceType;
	private String date;
	private int deleted;
	private DeviceModel deviceModel;
	private String deviceMobileNumber;

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getDeviceType() {
		return deviceType;
	}

	public void setDeviceType(String deviceType) {
		this.deviceType = deviceType;
	}

	public String getDate() {
		return date;
	}

	public void setDate(String date) {
		this.date = date;
	}

	public int getDeleted() {
		return deleted;
	}

	public void setDeleted(int deleted) {
		this.deleted = deleted;
	}

	@Override
	public String toString() {
		return super.toString();
	}

	public DeviceModel getDeviceModel() {
		return deviceModel;
	}

	public void setDeviceModel(DeviceModel deviceModel) {
		this.deviceModel = deviceModel;
	}

	public String getDeviceMobileNumber() {
		return deviceMobileNumber;
	}

	public void setDeviceMobileNumber(String deviceMobileNumber) {
		this.deviceMobileNumber = deviceMobileNumber;
	}
	

}