package model;

public class ActionMapAlert {

	private int id;
	private int actionMapId;
	private Alert alert;
	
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
	public Alert getAlert() {
		return alert;
	}
	public void setAlert(Alert alert) {
		this.alert = alert;
	}
	
}