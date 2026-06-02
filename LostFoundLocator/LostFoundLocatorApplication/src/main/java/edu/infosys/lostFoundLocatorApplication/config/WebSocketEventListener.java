package edu.infosys.lostFoundLocatorApplication.config;

import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import org.springframework.context.event.EventListener;
import org.springframework.beans.factory.annotation.*;
import edu.infosys.lostFoundLocatorApplication.dao.ChatController;
import org.springframework.stereotype.*;

@Component
public class WebSocketEventListener {
   @Autowired
   private ChatController chatController;
   @EventListener
   public void  handleWebSocketDisconnect(SessionDisconnectEvent event) {
	    String sessionId=event.getSessionId();
	    chatController.removeUser(sessionId);
   }
}
