package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.GroupImpl;
import model.Group;
import model.Response;

@Controller
public class GroupController {
	
	@RequestMapping(value = "/insertgroup", method = RequestMethod.POST ,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertGroup(@RequestBody Group group,HttpServletResponse response){
		setResonseForCache(response);
		GroupImpl groupImpl = new GroupImpl();
		return groupImpl.saveGroup(group);
	}
	
	@RequestMapping(value = "/getGroupList")
	public @ResponseBody List<Group> getUserList(HttpServletResponse response) {
		setResonseForCache(response);
		GroupImpl groupImpl = new GroupImpl();
		List<Group> groupList = groupImpl.getGroupList();
		return groupList;
	}
	

	@RequestMapping(value = "/updategroup", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateUser(@RequestBody Group group,HttpServletResponse response) {
		setResonseForCache(response);
		GroupImpl groupImpl = new GroupImpl();
		return groupImpl.updateGroup(group);
	}
	
	@RequestMapping(value = "/deletegroup", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteDevice(@RequestBody Group group,HttpServletResponse response) {
		setResonseForCache(response);
		GroupImpl groupImpl = new GroupImpl();
		return groupImpl.updateDeleteFlag(group);
	}

	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}
