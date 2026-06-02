package edu.infosys.lostFoundLocatorApplication.controller;
import edu.infosys.lostFoundLocatorApplication.bean.MatchItem;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import edu.infosys.lostFoundLocatorApplication.bean.MatchItemDTO;
import edu.infosys.lostFoundLocatorApplication.dao.MatchItemDao;
import edu.infosys.lostFoundLocatorApplication.service.MatchItemService;

@RestController
@RequestMapping("/lostfound")
//@CrossOrigin(origins="http://localhost:3355", allowCredentials="true")
public class MatchItemController {
  @Autowired
  private MatchItemDao matchItemDao;
  
  @Autowired
  private MatchItemService service;
  @PostMapping("/match")
  public void saveMatchItem(@RequestBody MatchItemDTO matchItemDTO) {
	  service.updateLostFoundItems(matchItemDTO);
	  MatchItem matchItem=new MatchItem(matchItemDTO);
	  matchItemDao.saveMatchItem(matchItem);
  }
  
  @GetMapping("/match")
  public List<MatchItem> getAllMatchItems(){
	  return matchItemDao.getAllMatchItems();
  }
}