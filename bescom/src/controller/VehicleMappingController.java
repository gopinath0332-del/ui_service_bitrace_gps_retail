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

import impl.VehicleMappingImpl;
import model.Response;
import model.VehicleMapping;

@Controller
public class VehicleMappingController {

	@RequestMapping(value = "/insertVehicleMapping",method = RequestMethod.POST,consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response insertVehicleMapping(@RequestBody VehicleMapping vehicleMapping,HttpServletResponse response){
		setResonseForCache(response);
		VehicleMappingImpl mappingImpl = new VehicleMappingImpl();
		return mappingImpl.saveVehicleMapping(vehicleMapping);
	}
	
	@RequestMapping(value = "/getVehicleMappingList")
	public @ResponseBody List<VehicleMapping> getVehicleMappingList(HttpServletResponse response) {
		setResonseForCache(response);
		VehicleMappingImpl mappingImpl = new VehicleMappingImpl();
		List<VehicleMapping> vehicleMappingList = mappingImpl.getMappingList();
		return vehicleMappingList;
	}
	
	@RequestMapping(value = "/getVehicleMappingForVehicleId")
	public @ResponseBody VehicleMapping getVehicleMappingForVehicleId(@RequestParam int vehicleId,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleMappingImpl mappingImpl = new VehicleMappingImpl();
		VehicleMapping vehicleMapping = mappingImpl.getVehicleMapping(vehicleId);
		return vehicleMapping;
	}
	
	@RequestMapping(value = "/updateVehicleMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response updateVehicleMapping(@RequestBody VehicleMapping vehicleMapping,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleMappingImpl mappingImpl = new VehicleMappingImpl();
		return mappingImpl.updateVehicleMapping(vehicleMapping);
	}
	
	@RequestMapping(value = "/deleteVehicleMapping", method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE)
	public @ResponseBody Response deleteDevice(@RequestBody VehicleMapping vehicleMapping,HttpServletResponse response) {
		setResonseForCache(response);
		VehicleMappingImpl mappingImpl = new VehicleMappingImpl();
		return mappingImpl.updateDeleteFlag(vehicleMapping);
	}
	
	private void setResonseForCache(HttpServletResponse response) {
		response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // HTTP 1.1.
		response.setHeader("Pragma", "no-cache"); // HTTP 1.0.
		response.setHeader("Expires", "0"); 
	}
}
