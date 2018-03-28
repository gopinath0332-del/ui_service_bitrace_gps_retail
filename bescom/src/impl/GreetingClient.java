package impl;
import java.net.*;
import java.io.*;

public class GreetingClient {

   public static void main(String [] args) {
      String serverName = "localhost";
      int port = 1885;
      try {
         System.out.println("Connecting to " + serverName + " on port " + port);
         Socket client = new Socket(serverName, port);
         
         System.out.println("Just connected to " + client.getRemoteSocketAddress());
         OutputStream outToServer = client.getOutputStream();
         DataOutputStream out = new DataOutputStream(outToServer);
         
         out.writeUTF("))�(9wF'60I�U�;�↵x!4^ ))�(9wF'0I�T�;�↵x!4u "
         		+ "))�(9wF'V0I�U�;�↵x!46 "+ client.getLocalSocketAddress());
         /*InputStream inFromServer = client.getInputStream();
         DataInputStream in = new DataInputStream(inFromServer);
         
         System.out.println("Server says " + in.readUTF());*/ 	
         client.close();
      }catch(IOException e) {
         e.printStackTrace();
      }
   }
}