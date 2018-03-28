package impl;

import model.Response;
import model.User;
import model.UserProfileInfo;
import model.UserProfilePassword;
import utils.MD5Algorithm;

public class ProfileImpl extends DBImpl{

	public Response updateProfileInfo(UserProfileInfo userProfileInfo){
		Response response = new Response();
		LoginValidation loginValidation = new LoginValidation();
		User userObject = loginValidation.getUserObject(userProfileInfo.getUserName());
		if(userObject != null){
			userObject.setFirstName(userProfileInfo.getFirstName());
			userObject.setLastName(userProfileInfo.getLastName());
			userObject.setMobile(userProfileInfo.getMobileNumber());
			userObject.setEmail(userProfileInfo.getEmail());
			userObject.setOccupation(userProfileInfo.getOccupation());
			boolean status = update(userObject);
			if(status){
				response.setResult("Profile updated successfully");
			}else{
				response.setResult("Error while update user profile");
			}
		}
		else{
			response.setResult("Error while update user profile");
		}
		return response;
	}
	
	public Response updateProfilePassword(UserProfilePassword userProfilePassword){
		Response response = new Response();
		LoginValidation loginValidation = new LoginValidation();
		User userObject = loginValidation.getUserObject(userProfilePassword.getUserName());
		if(userObject != null){
			String oldPass = MD5Algorithm.cryptWithMD5(userProfilePassword.getOldPassword());
			if(oldPass.equalsIgnoreCase(userObject.getPassword())){
				userObject.setPassword(MD5Algorithm.cryptWithMD5(userProfilePassword.getNewPassword()));
				boolean status = update(userObject);
				if(status){
					response.setResult("Password updated successfully");
				}else{
					response.setResult("Error while update Password");
				}
			}else{
				response.setResult("Current Password is incorrect");
			}
		}
		else{
			response.setResult("Error while update Password");
		}
		return response;
	}
	
	public void updateProfilePicture(String fileName,String userName){
		LoginValidation loginValidation = new LoginValidation();
		User userObject = loginValidation.getUserObject(userName);
		if(userObject != null){
			userObject.setProfilePic(fileName);
			update(userObject);
		}
	}
	
}