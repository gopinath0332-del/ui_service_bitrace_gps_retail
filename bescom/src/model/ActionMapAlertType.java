package model;

public class ActionMapAlertType {

	private int id;
	private int actionMapId;
	private AlertType alertType;
	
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
	public AlertType getAlertType() {
		return alertType;
	}
	public void setAlertType(AlertType alertType) {
		this.alertType = alertType;
	}
	
}