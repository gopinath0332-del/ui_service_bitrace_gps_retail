package model;

public class ActionMapAction {

	private int id;
	private int actionMapId;
	private Action action;
	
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
	public Action getAction() {
		return action;
	}
	public void setAction(Action action) {
		this.action = action;
	}
	
}