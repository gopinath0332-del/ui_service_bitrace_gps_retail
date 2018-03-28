package model;

public class ActionMapVehicle {

	private int id;
	private int actionMapId;
	private Vehicle vehicle;
	
	public Vehicle getVehicle() {
		return vehicle;
	}
	public void setVehicle(Vehicle vehicle) {
		this.vehicle = vehicle;
	}
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public int getActionMapId() {
		return actionMapId;
	}
	public void setActionMapId(int actionMapId) {
		this.actionMapId = actionMapId;
	}
	
}