package model;

public class VehEngineStatus {

	private int id;
	private Vehicle vehicle;
	private int engineStatus;
	private String date;
	private int sendStatus;

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public Vehicle getVehicle() {
		return vehicle;
	}

	public void setVehicle(Vehicle vehicle) {
		this.vehicle = vehicle;
	}

	public int getEngineStatus() {
		return engineStatus;
	}

	public void setEngineStatus(int engineStatus) {
		this.engineStatus = engineStatus;
	}

	public String getDate() {
		return date;
	}

	public void setDate(String date) {
		this.date = date;
	}

	public int getSendStatus() {
		return sendStatus;
	}

	public void setSendStatus(int sendStatus) {
		this.sendStatus = sendStatus;
	}

}