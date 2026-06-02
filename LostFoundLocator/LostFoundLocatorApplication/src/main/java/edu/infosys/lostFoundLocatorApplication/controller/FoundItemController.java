package edu.infosys.lostFoundLocatorApplication.controller;
import edu.infosys.lostFoundLocatorApplication.bean.*;
import edu.infosys.lostFoundLocatorApplication.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import edu.infosys.lostFoundLocatorApplication.dao.LostItemDao;
import java.util.List;

import edu.infosys.lostFoundLocatorApplication.bean.FoundItem;
import edu.infosys.lostFoundLocatorApplication.service.FoundItemService;

@RestController
@RequestMapping("/lostfound")
public class FoundItemController {

	@Autowired
	private FoundItemService service;
	@Autowired
	private LostItemDao lostItemDao;
	

	@PostMapping("/found")
	public ResponseEntity<String> saveFoundItem(@RequestBody FoundItem item) {
		service.saveFoundItem(item);
		return ResponseEntity.ok("Found item saved successfully");
	}

	@GetMapping("/found")
	public ResponseEntity<List<FoundItem>> getAllFoundItems() {
		return ResponseEntity.ok(service.getAllFoundItems());
	}

	@GetMapping("/found/{id}")
	public ResponseEntity<FoundItem> getFoundItemById(@PathVariable String id) {
		return ResponseEntity.ok(service.getFoundItemById(id));
	}

	@DeleteMapping("/found/{id}")
	public ResponseEntity<String> deleteFoundItem(@PathVariable String id) {
		service.deleteFoundItemById(id);
		return ResponseEntity.ok("Found item deleted successfully");
	}

	@PutMapping("/found")
	public ResponseEntity<String> updateFoundItem(@RequestBody FoundItem item) {
		service.saveFoundItem(item);
		return ResponseEntity.ok("Found item updated successfully");
	}

	@GetMapping("/found-id")
	public ResponseEntity<String> generateId() {
		return ResponseEntity.ok(service.generateFoundItemId());
	}
	
	@GetMapping("/found-id/{id}")
	public List<FoundItemDTO> getFoundItemsByLostItem(@PathVariable String id) {
	    LostItem lostItem = lostItemDao.getLostItemById(id); 
	    return service.collectFoundItems(lostItem); 
	}
}