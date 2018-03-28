package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.GroupMappingImpl;
import model.GroupMapping;
import model.Response;

 @Controller
 public class GroupMappingController {
	
	@RequestMapping(value = "/insertGroupMapping",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertGroupMapping(@RequestBody GroupMapping groupMapping,HttpServletResponse response){
		setResonseForCache(response);
		GroupMappingImpl mappingImpl = new GroupMappingImpl();
		return mappingImpl.saveGroupMapping(groupMapping);
	}
	
	@RequestMapping(value = "/getGroupMappingList")
	public @ResponseBody List<GroupMapping> getGroupMappingList(HttpServletResponse response) {
		setResonseForCache(response);
		GroupMappingImpl mappingImpl = new GroupMappingImpl();
		List<GroupMapping> groupMappingList = mappingImpl.getMappingList();
		return groupMappingList;
	}
	
	@RequestMapping(value = "/updateGroupMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateGroupMapping(@RequestBody GroupMapping groupMapping,HttpServletResponse response) {
		setResonseForCache(response);
		GroupMappingImpl mappingImpl = new GroupMappingImpl();
		return mappingImpl.updateGroupMapping(groupMapping);
	}
	
	@RequestMapping(value = "/deleteGroupMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteGroupMapping(@RequestBody GroupMapping groupMapping,HttpServletResponse response) {
		setResonseForCache(response);
		GroupMappingImpl mappingImpl = new GroupMappingImpl();
		return mappingImpl.deleteGroupMapping(groupMapping);
	}
	
	@RequestMapping(value = "/getGroupMappingListForGroupId")
	  public @ResponseBody GroupMapping getGroupMappingListForGroupId(int groupId,HttpServletResponse response) {
		setResonseForCache(response);
	    GroupMappingImpl mappingImpl = new GroupMappingImpl();
	    GroupMapping groupMappingObj = mappingImpl.getMappingForGroupId(groupId);
	    return groupMappingObj;
	  }
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}

 }
