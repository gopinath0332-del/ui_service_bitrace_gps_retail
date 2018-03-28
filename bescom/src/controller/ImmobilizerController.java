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

import impl.AddSosImpl;
import impl.VehicleEngineImpl;
import model.AddSos;
import model.Response;
import model.SubGroup;
import model.VehEngineStatus;
import model.Vehicle;

@Controller
public class ImmobilizerController {
	
	@RequestMapping(value = "/getSoslist")
	public @ResponseBody List<AddSos> getSoslist(HttpServletResponse response) {
		setResonseForCache(response);
		AddSosImpl sosImpl = new AddSosImpl();
		List<AddSos> sosList = sosImpl.getSoslist();
		return sosList;
	}
	
	@RequestMapping(value = "/insertSosNumber",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertSosNumber(@RequestBody AddSos addSos,HttpServletResponse response){
		setResonseForCache(response);
		AddSosImpl sosImpl = new AddSosImpl();
		return sosImpl.saveSos(addSos);
	}
	
	@RequestMapping(value = "/updateSosNumber", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateSosNumber(@RequestBody AddSos addSos,HttpServletResponse response) {
		setResonseForCache(response);
		AddSosImpl sosImpl = new AddSosImpl();
		return sosImpl.updateSos(addSos);
	}
	
	@RequestMapping(value = "/deleteSosNumber", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteSosNumber(@RequestBody AddSos addSos,HttpServletResponse response) {
		setResonseForCache(response);
		AddSosImpl sosImpl = new AddSosImpl();
		return sosImpl.updateDeleteFlag(addSos);
	}
	
	@RequestMapping(value = "/getVehEnglist")
	public @ResponseBody List<Vehicle> getVehEnglist(HttpServletResponse response) {
		setResonseForCache(response);
		VehicleEngineImpl vehEngImpl = new VehicleEngineImpl();
		List<Vehicle> vehEngList = vehEngImpl.getVehEnglist();
		return vehEngList;
	}
	
	@RequestMapping(value = "/insertVehEngStatus",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertVehEngStatus(@RequestBody VehEngineStatus vehEngStatus,HttpServletResponse response){
		setResonseForCache(response);
		VehicleEngineImpl vehEngImpl = new VehicleEngineImpl();
		return vehEngImpl.saveVehEngStatus(vehEngStatus);
	}
	
	@RequestMapping(value = "/updateVehEngStatus", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateVehEngStatus(@RequestBody VehEngineStatus vehEngStatus,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleEngineImpl vehEngImpl = new VehicleEngineImpl();
		return vehEngImpl.saveVehEngStatus(vehEngStatus);
	}
	
	@RequestMapping(value = "/getCenterNumber")
	public @ResponseBody String getCenterNumber(HttpServletResponse response) {
		setResonseForCache(response);
		AddSosImpl sosImpl = new AddSosImpl();
		return sosImpl.getCenterNumber().getValue();
	}

	@RequestMapping(value = "/getSubGroup")
	public @ResponseBody SubGroup getSubGroup(@RequestParam int vehicleId,HttpServletResponse response) {
		setResonseForCache(response);
		AddSosImpl sosImpl = new AddSosImpl();
		return sosImpl.getSubGroup(vehicleId);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
	
}
