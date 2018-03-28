package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.GroupImpl;
import impl.SubGroupImpl;
import model.Group;
import model.Response;
import model.SubGroup;

@Controller
public class SubGroupController {
	
	
	@RequestMapping(value = "/getGroupForSubGrouplist")
	public @ResponseBody List<Group> getGroupForSubGrouplist(HttpServletResponse response) {
		setResonseForCache(response);
		GroupImpl groupImpl = new GroupImpl();
		List<Group> groupList = groupImpl.getGroupList();
		return groupList;
	}
	
	@RequestMapping(value = "/getSubGroupForGroup")
	public @ResponseBody List<SubGroup> getSubGroupForGroup(@RequestParam int groupId,HttpServletResponse response) {
		setResonseForCache(response);
		SubGroupImpl groupImpl = new SubGroupImpl();
		List<SubGroup> subGroupList = groupImpl.getSubGroupForGroup(groupId);
		return subGroupList;
	}
	
	
	@RequestMapping(value = "/getSubGroupList")
	public @ResponseBody List<SubGroup> getSubGroupList(HttpServletResponse response) {
		setResonseForCache(response);
		SubGroupImpl groupImpl = new SubGroupImpl();
		List<SubGroup> subGroupList = groupImpl.getSubGroupList();
		return subGroupList;
	}

	@RequestMapping(value = "/insertSubGroup", method = RequestMethod.POST ,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertSubGroup(@RequestBody SubGroup subGroup,HttpServletResponse response){
		setResonseForCache(response);
		SubGroupImpl groupImpl = new SubGroupImpl();
		return groupImpl.saveSubGroup(subGroup);
	}
	

	@RequestMapping(value = "/updateSubGroup", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateSubGroup(@RequestBody SubGroup subGroup,HttpServletResponse response) {
		setResonseForCache(response);
		SubGroupImpl groupImpl = new SubGroupImpl();
		return groupImpl.updateSubGroup(subGroup);
	}
	
	@RequestMapping(value = "/deleteSubGroup", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteSubgroup(@RequestBody SubGroup subGroup,HttpServletResponse response) {
		setResonseForCache(response);
		SubGroupImpl groupImpl = new SubGroupImpl();
		return groupImpl.updateDeleteFlag(subGroup);
	}

	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}
