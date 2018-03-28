package model;

public class Boundary {
	
	private int id;
	private int vehicleCode;
	private String latitude;
	private String longitude;
	private int boundaryLine;
	private int boundarytStatus;
	private String createdAt;
	
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public int getVehicleCode() {
		return vehicleCode;
	}
	public void setVehicleCode(int vehicleCode) {
		this.vehicleCode = vehicleCode;
	}
	public String getLatitude() {
		return latitude;
	}
	public void setLatitude(String latitude) {
		this.latitude = latitude;
	}
	public String getLongitude() {
		return longitude;
	}
	public void setLongitude(String longitude) {
		this.longitude = longitude;
	}
	public int getBoundaryLine() {
		return boundaryLine;
	}
	public void setBoundaryLine(int boundaryLine) {
		this.boundaryLine = boundaryLine;
	}
	public int getBoundarytStatus() {
		return boundarytStatus;
	}
	public void setBoundarytStatus(int boundarytStatus) {
		this.boundarytStatus = boundarytStatus;
	}
	public String getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(String createdAt) {
		this.createdAt = createdAt;
	}
	
	

}
