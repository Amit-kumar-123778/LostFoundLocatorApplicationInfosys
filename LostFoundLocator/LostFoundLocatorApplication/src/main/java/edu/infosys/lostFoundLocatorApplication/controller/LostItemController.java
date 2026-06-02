package edu.infosys.lostFoundLocatorApplication.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import edu.infosys.lostFoundLocatorApplication.bean.LostItem;
import edu.infosys.lostFoundLocatorApplication.service.LostItemService;
import edu.infosys.lostFoundLocatorApplication.service.LostfoundUserService;

@RestController
@RequestMapping("/lostfound")
public class LostItemController {

    @Autowired
    private LostItemService lostService;

    @Autowired
    private LostfoundUserService userService;

    @PostMapping("/lost")
    public ResponseEntity<String> saveLostItem(@RequestBody LostItem lostItem) {
        lostService.saveLostItem(lostItem);
        return ResponseEntity.ok("Lost item saved successfully");
    }

    @GetMapping("/lost")
    public ResponseEntity<List<LostItem>> getAllLostItems() {
        return ResponseEntity.ok(lostService.getAllLostItems());
    }

    @GetMapping("/lost/{id}")
    public ResponseEntity<LostItem> getLostItemById(@PathVariable String id) {
        return ResponseEntity.ok(lostService.getLostItemById(id));
    }

    @DeleteMapping("/lost/{id}")
    public ResponseEntity<String> deleteLostItemById(@PathVariable String id) {
        lostService.deleteLostItemById(id);
        return ResponseEntity.ok("Lost item deleted successfully");
    }

    @PutMapping("/lost")
    public ResponseEntity<String> updateLostItem(@RequestBody LostItem lostItem) {
        lostService.saveLostItem(lostItem);
        return ResponseEntity.ok("Lost item updated successfully");
    }

    @GetMapping("/lost-id")
    public ResponseEntity<String> generateLostItemId() {
        return ResponseEntity.ok(lostService.generateLostItemId());
    }

    @GetMapping("/lost-user")
    public ResponseEntity<List<LostItem>> getLostItemsByUsername() {
        String userId = userService.getUserId();
        return ResponseEntity.ok(lostService.getLostItemsByUsername(userId));
    }
}