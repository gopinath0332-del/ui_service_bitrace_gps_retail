package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.ActionMappingImpl;
import model.ActionMapping;
import model.Alert;
import model.AlertType;
import model.Response;

@Controller
public class ActionMappingController {
	
	@RequestMapping(value = "/insertActionMapping",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertActionMapping(@RequestBody ActionMapping actionMapping,HttpServletResponse response){
		setResonseForCache(response);
		ActionMappingImpl mappingImpl = new ActionMappingImpl();
		return mappingImpl.saveActionMapping(actionMapping);
	}
	
	@RequestMapping(value = "/getActionMappingList")
	public @ResponseBody List<ActionMapping> getActionMappingList(HttpServletResponse response) {
		setResonseForCache(response);
		ActionMappingImpl mappingImpl = new ActionMappingImpl();
		List<ActionMapping> actionMappingList = mappingImpl.getMappingList();
		return actionMappingList;
	}
	
	@RequestMapping(value = "/updateActionMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateActionMapping(@RequestBody ActionMapping groupMapping,HttpServletResponse response) {
		setResonseForCache(response);
		ActionMappingImpl mappingImpl = new ActionMappingImpl();
		return mappingImpl.updateActionMapping(groupMapping);
	}
	
	@RequestMapping(value = "/deleteActionMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteActionMapping(@RequestBody ActionMapping actionMapping,HttpServletResponse response) {
		setResonseForCache(response);
		ActionMappingImpl mappingImpl = new ActionMappingImpl();
		return mappingImpl.deleteActionMapping(actionMapping);
	}
	
	@RequestMapping(value = "/getAlertTypelist")
	public @ResponseBody List<AlertType> getAlertTypeList(HttpServletResponse response) {
		setResonseForCache(response);
		ActionMappingImpl mappingImpl = new ActionMappingImpl();
		List<AlertType> actionMappingList = mappingImpl.getAlertTypeList();
		return actionMappingList;
	}
	
	@RequestMapping(value = "/getAlertlist")
	public @ResponseBody List<Alert> getAlertList(HttpServletResponse response) {
		setResonseForCache(response);
		ActionMappingImpl mappingImpl = new ActionMappingImpl();
		List<Alert> actionMappingList = mappingImpl.getAlertList();
		return actionMappingList;
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}