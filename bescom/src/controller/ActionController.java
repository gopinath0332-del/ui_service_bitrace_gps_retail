package controller;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import impl.ActionImpl;
import model.Action;
import model.Response;

@Controller
public class ActionController {

	@RequestMapping(value = "/insertAction",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertAction(@RequestBody Action action,HttpServletResponse response){
		setResonseForCache(response);
		ActionImpl actionImpl = new ActionImpl();
		return actionImpl.saveAction(action);
	}
	
	@RequestMapping(value = "/getActionlist")
	public @ResponseBody List<Action> getActionList(HttpServletResponse response) {
		setResonseForCache(response);
		ActionImpl actionImpl = new ActionImpl();
		List<Action> actionList = actionImpl.getActionList();
		return actionList;
	}
	
	@RequestMapping(value = "/updateAction", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateAction(@RequestBody Action action,HttpServletResponse response) {
		setResonseForCache(response);
		ActionImpl actionImpl = new ActionImpl();
		return actionImpl.updateAction(action);
	}
	
	@RequestMapping(value = "/deleteAction", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteAction(@RequestBody Action action,HttpServletResponse response) {
		setResonseForCache(response);
		ActionImpl actionImpl = new ActionImpl();
		return actionImpl.updateDeleteFlag(action);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
}
