package model;

public class Vehicle {
	
	private int id;
	private String vehicleType;
	private String vehicleCode;
	private String vehicleNumber;
	private int vehicleSpeed;
	private String date;
	private String geoFenceTime;
	private String vehicleStatusTime;
	private String speedTime;
	private String gpsTime;
	private String fuelLevelTime;
	private String tempTime;
	private String sosTime;
	private int deleted;
	private int engineStatus;
	
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getVehicleNumber() {
		return vehicleNumber;
	}
	public void setVehicleNumber(String vehicleNumber) {
		this.vehicleNumber = vehicleNumber;
	}
	public String getVehicleType() {
		return vehicleType;
	}
	public void setVehicleType(String vehicleType) {
		this.vehicleType = vehicleType;
	}
	public String getDate() {
		return date;
	}
	public void setDate(String date) {
		this.date = date;
	}
	public String getVehicleCode() {
		return vehicleCode;
	}
	public void setVehicleCode(String vehicleCode) {
		this.vehicleCode = vehicleCode;
	}
	@Override
	  public String toString() {
	  
	    System.out.println(date);
	    return super.toString();
	  }
	public int getVehicleSpeed() {
		return vehicleSpeed;
	}
	public void setVehicleSpeed(int vehicleSpeed) {
		this.vehicleSpeed = vehicleSpeed;
	}
	public String getSpeedTime() {
		return speedTime;
	}
	public void setSpeedTime(String speedTime) {
		this.speedTime = speedTime;
	}
	public String getGpsTime() {
		return gpsTime;
	}
	public void setGpsTime(String gpsTime) {
		this.gpsTime = gpsTime;
	}
	public String getVehicleStatusTime() {
		return vehicleStatusTime;
	}
	public void setVehicleStatusTime(String vehicleStatusTime) {
		this.vehicleStatusTime = vehicleStatusTime;
	}
	public int getDeleted() {
		return deleted;
	}
	public void setDeleted(int deleted) {
		this.deleted = deleted;
	}
	
	public String getGeoFenceTime() {
		return geoFenceTime;
	}
	public void setGeoFenceTime(String geoFenceTime) {
		this.geoFenceTime = geoFenceTime;
	}
	
	public String getFuelLevelTime() {
		return fuelLevelTime;
	}
	public void setFuelLevelTime(String fuelLevelTime) {
		this.fuelLevelTime = fuelLevelTime;
	}
	public String getTempTime() {
		return tempTime;
	}
	public void setTempTime(String tempTime) {
		this.tempTime = tempTime;
	}
	public String getSosTime() {
		return sosTime;
	}
	public void setSosTime(String sosTime) {
		this.sosTime = sosTime;
	}
	public int getEngineStatus() {
		return engineStatus;
	}
	public void setEngineStatus(int engineStatus) {
		this.engineStatus = engineStatus;
	}
	
}