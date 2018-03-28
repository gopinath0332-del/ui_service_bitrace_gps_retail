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

import impl.VehicleImpl;
import model.Response;
import model.Vehicle;

@Controller
public class VehicleController {
	
	@RequestMapping(value = "/insertVehicle",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertDevice(@RequestBody Vehicle Vehicle,HttpServletResponse response){
		setResonseForCache(response);
		VehicleImpl vehicleImpl = new VehicleImpl();
		return vehicleImpl.saveVehicle(Vehicle);
	}
	
	@RequestMapping(value = "/getVehiclelist")
	public @ResponseBody List<Vehicle> getDeviceList(HttpServletResponse response) {
		setResonseForCache(response);
		VehicleImpl vehicleImpl = new VehicleImpl();
		List<Vehicle> vehicleList = vehicleImpl.getVehicleList();
		return vehicleList;
	}
	
	@RequestMapping(value = "/getVehiclelistForGM")
	public @ResponseBody List<Vehicle> getVehiclelistForGM(HttpServletResponse response) {
		setResonseForCache(response);
		VehicleImpl vehicleImpl = new VehicleImpl();
		List<Vehicle> vehicleList = vehicleImpl.getVehicleListForGroupMapping();
		return vehicleList;
	}
	
	@RequestMapping(value = "/getVehiclelistForGroupMapId")
	public @ResponseBody List<Vehicle> getVehiclelistForSubGroup(@RequestParam int id,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleImpl vehicleImpl = new VehicleImpl();
		List<Vehicle> vehicleList = vehicleImpl.getVehicleListForSubGroup(id);
		return vehicleList;
	}
	
	@RequestMapping(value = "/updateVehicle", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateUser(@RequestBody Vehicle Vehicle,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleImpl vehicleImpl = new VehicleImpl();
		return vehicleImpl.updateVehicle(Vehicle);
	}
	
	@RequestMapping(value = "/deleteVehicle", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteDevice(@RequestBody Vehicle Vehicle,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleImpl vehicleImpl = new VehicleImpl();
		return vehicleImpl.updateDeleteFlag(Vehicle);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}

}