package model;

import java.util.Set;

public class GroupMapping {

	private int groupMapId;
	private SubGroup subGroup;
	private String date;
	private int deleted;
	private Set<GroupMapDetails> groupMapDetails;
	
	public String getDate() {
		return date;
	}
	public void setDate(String date) {
		this.date = date;
	}
	public int getDeleted() {
		return deleted;
	}
	public void setDeleted(int deleted) {
		this.deleted = deleted;
	}
	
	public Set<GroupMapDetails> getGroupMapDetails() {
		return groupMapDetails;
	}
	public void setGroupMapDetails(Set<GroupMapDetails> groupMapDetails) {
		this.groupMapDetails = groupMapDetails;
	}
	public int getGroupMapId() {
		return groupMapId;
	}
	public void setGroupMapId(int groupMapId) {
		this.groupMapId = groupMapId;
	}
	public SubGroup getSubGroup() {
		return subGroup;
	}
	public void setSubGroup(SubGroup subGroup) {
		this.subGroup = subGroup;
	}

}