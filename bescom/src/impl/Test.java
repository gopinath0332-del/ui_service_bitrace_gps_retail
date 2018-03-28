package impl;

public class Test {

	public static void main(String args[]){
		System.out.println(convertReqToHexa("))� 9 wF �"));
		System.out.println(convertReqToHexa("))�(9 wF"));
	}
	
	private static String convertReqToHexa(String request){
		
		 char[] chars = request.toCharArray();
		    StringBuffer hex = new StringBuffer();
		    for (int i = 0; i < chars.length; i++)
		    {
		        String data = Integer.toHexString(chars[i]);
		        if(data.length() == 1)
		        	data = "0"+data;
		    	hex.append(data);
		    }
		    return hex.toString();
		
	}
}
