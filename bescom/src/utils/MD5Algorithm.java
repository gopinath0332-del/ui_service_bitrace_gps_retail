package utils;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

import org.apache.log4j.Logger;

import utils.MD5Algorithm;

public class MD5Algorithm {
	
	private static MessageDigest md;
	private static Logger logger = Logger.getLogger(MD5Algorithm.class);

	public static String cryptWithMD5(String pass){
		try {
	        md = MessageDigest.getInstance("MD5");
	        byte[] passBytes = pass.getBytes();
	        md.reset();
	        byte[] digested = md.digest(passBytes);
	        StringBuffer sb = new StringBuffer();
	        for(int i=0;i<digested.length;i++){
	            sb.append(Integer.toHexString(0xff & digested[i]));
	        }
	        return sb.toString();
	    } catch (NoSuchAlgorithmException e) {
	    	logger.error("Error while generate encrypted password : ",e);
	    }
	    return null;
	}

}
