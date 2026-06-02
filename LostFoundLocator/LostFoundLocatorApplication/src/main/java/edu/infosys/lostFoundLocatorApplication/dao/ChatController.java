package edu.infosys.lostFoundLocatorApplication.dao;

import java.util.*;
import org.springframework.messaging.simp.stomp.*;
import org.springframework.messaging.handler.annotation.*;
import edu.infosys.lostFoundLocatorApplication.bean.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/lostfound")
public class ChatController {
   @Autowired
   private SimpMessagingTemplate messagingTemplate;
   //online users
   private final Set<String> onlineUsers =Collections.synchronizedSet(new HashSet<>());
   //map sessionid-> username for disconnected handling
   private final Map<String, String> sessionIdToUser =Collections.synchronizedMap(new HashMap<>());
   
   //rest endpoint to check current users
   @GetMapping("/users")
   public Set<String> getOnlineUsers(){
	   return onlineUsers;
   }
   @MessageMapping("/register")
   public void register(ChatMessage message, StompHeaderAccessor headerAccessor) {
	   String sessionId =headerAccessor.getSessionId();
	   String username=message.getSender();
	   if(username!=null && !username.trim().isEmpty()) {
		   onlineUsers.add(username);
		   sessionIdToUser.put(sessionId, username);
		   broadcastUserList();
	   }
   }
   @MessageMapping("/sendMessage")
   public void sendMessage(ChatMessage message) {
	   messagingTemplate.convertAndSend("/topic/messages",message);
   }
   
   public void removeUser(String sessionId) {
	   String username=sessionIdToUser.get(sessionId);
	   if(username!=null) {
		   onlineUsers.remove(username);
		   sessionIdToUser.remove(sessionId);
	   }
   }
   
   private void broadcastUserList() {
	   messagingTemplate.convertAndSend("/topic/users", onlineUsers);
   }
}
