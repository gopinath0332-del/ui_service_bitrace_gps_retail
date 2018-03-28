package model;

public class Details {
	
	private int id;  
	private Device device;
	private String gpsStatus;
	private String vehicleStatus;
	private String nameOfMaker;
	private String date;
	private String time;
	private String latitude;
	private String longtitude;
	private String fuelLevel;
	private String temperatureValue;
	private String sosSwitch;
	private String speed;
	private String createdAt;
	private String lastLatitude;
	private String lastLongitude;
	private int boundryExceeded;
	private int speedExceeded;
	
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public Device getDevice() {
		return device;
	}
	public void setDevice(Device device) {
		this.device = device;
	}
	public String getNameOfMaker() {
		return nameOfMaker;
	}
	public void setNameOfMaker(String nameOfMaker) {
		this.nameOfMaker = nameOfMaker;
	}
	public String getDate() {
		return date;
	}
	public void setDate(String date) {
		this.date = date;
	}
	public String getTime() {
		return time;
	}
	public void setTime(String time) {
		this.time = time;
	}
	public String getLatitude() {
		return latitude;
	}
	public void setLatitude(String latitude) {
		this.latitude = latitude;
	}
	public String getLongtitude() {
		return longtitude;
	}
	public void setLongtitude(String longtitude) {
		this.longtitude = longtitude;
	}
	public String getSpeed() {
		return speed;
	}
	public void setSpeed(String speed) {
		this.speed = speed;
	}
	public String getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(String createdAt) {
		this.createdAt = createdAt;
	}
	public String getGpsStatus() {
		return gpsStatus;
	}
	public void setGpsStatus(String gpsStatus) {
		this.gpsStatus = gpsStatus;
	}
	public String getVehicleStatus() {
		return vehicleStatus;
	}
	public void setVehicleStatus(String vehicleStatus) {
		this.vehicleStatus = vehicleStatus;
	}
	
	public String getSosSwitch() {
		return sosSwitch;
	}
	public void setSosSwitch(String sosSwitch) {
		this.sosSwitch = sosSwitch;
	}
	public String getFuelLevel() {
		return fuelLevel;
	}
	public void setFuelLevel(String fuelLevel) {
		this.fuelLevel = fuelLevel;
	}
	public String getTemperatureValue() {
		return temperatureValue;
	}
	public void setTemperatureValue(String temperatureValue) {
		this.temperatureValue = temperatureValue;
	}
	public String getLastLatitude() {
		return lastLatitude;
	}
	public void setLastLatitude(String lastLatitude) {
		this.lastLatitude = lastLatitude;
	}
	public String getLastLongitude() {
		return lastLongitude;
	}
	public void setLastLongitude(String lastLongitude) {
		this.lastLongitude = lastLongitude;
	}
	public int getBoundryExceeded() {
		return boundryExceeded;
	}
	public void setBoundryExceeded(int boundryExceeded) {
		this.boundryExceeded = boundryExceeded;
	}
	public int getSpeedExceeded() {
		return speedExceeded;
	}
	public void setSpeedExceeded(int speedExceeded) {
		this.speedExceeded = speedExceeded;
	}
	
}