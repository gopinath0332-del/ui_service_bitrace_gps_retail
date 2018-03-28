package model;

import java.util.Set;

public class ActionMapping {
	
	private int actionMapId;
	private SubGroup subGroup;
	private Set<ActionMapAction> actionMapActions;
	private Set<ActionMapVehicle> actionMapVehicles;
	private Set<ActionMapAlert> actionMapAlerts;
	private Set<ActionMapAlertType> actionMapAlertTypes;
	private int deleted;

	public Set<ActionMapAction> getActionMapActions() {
		return actionMapActions;
	}
	public void setActionMapActions(Set<ActionMapAction> actionMapActions) {
		this.actionMapActions = actionMapActions;
	}
	public Set<ActionMapVehicle> getActionMapVehicles() {
		return actionMapVehicles;
	}
	public void setActionMapVehicles(Set<ActionMapVehicle> actionMapVehicles) {
		this.actionMapVehicles = actionMapVehicles;
	}
	public Set<ActionMapAlert> getActionMapAlerts() {
		return actionMapAlerts;
	}
	public void setActionMapAlerts(Set<ActionMapAlert> actionMapAlerts) {
		this.actionMapAlerts = actionMapAlerts;
	}
	public Set<ActionMapAlertType> getActionMapAlertTypes() {
		return actionMapAlertTypes;
	}
	public void setActionMapAlertTypes(Set<ActionMapAlertType> actionMapAlertTypes) {
		this.actionMapAlertTypes = actionMapAlertTypes;
	}
	public int getActionMapId() {
		return actionMapId;
	}
	public void setActionMapId(int actionMapId) {
		this.actionMapId = actionMapId;
	}
	public int getDeleted() {
		return deleted;
	}
	public void setDeleted(int deleted) {
		this.deleted = deleted;
	}
	public SubGroup getSubGroup() {
		return subGroup;
	}
	public void setSubGroup(SubGroup subGroup) {
		this.subGroup = subGroup;
	}

}