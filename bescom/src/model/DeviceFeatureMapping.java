package model;

public class DeviceFeatureMapping {

	private int id;
	private DeviceModel deviceModel;
	private DeviceFeature deviceFeature;
	
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public DeviceModel getDeviceModel() {
		return deviceModel;
	}
	public void setDeviceModel(DeviceModel deviceModel) {
		this.deviceModel = deviceModel;
	}
	public DeviceFeature getDeviceFeature() {
		return deviceFeature;
	}
	public void setDeviceFeature(DeviceFeature deviceFeature) {
		this.deviceFeature = deviceFeature;
	}
	
	
	
}
