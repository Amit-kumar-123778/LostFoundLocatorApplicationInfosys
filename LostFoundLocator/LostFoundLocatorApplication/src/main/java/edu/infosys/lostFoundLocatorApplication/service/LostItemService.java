package edu.infosys.lostFoundLocatorApplication.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import edu.infosys.lostFoundLocatorApplication.bean.LostItem;
import edu.infosys.lostFoundLocatorApplication.dao.LostItemDao;

@Service
public class LostItemService {

    @Autowired
    private LostItemDao lostItemDao;

    public void saveLostItem(LostItem lostItem) {
        lostItemDao.saveLostItem(lostItem);
    }

    public List<LostItem> getAllLostItems() {
        return lostItemDao.getAllLostItems();
    }

    public LostItem getLostItemById(String id) {
        return lostItemDao.getLostItemById(id);
    }

    public void deleteLostItemById(String id) {
        lostItemDao.deleteLostItemById(id);
    }

    public List<LostItem> getLostItemsByUsername(String username) {
        return lostItemDao.getLostItemsByUsername(username);
    }

    public String generateLostItemId() {
        String newId = "";
        String id = lostItemDao.getLastId();

        if (id == null) {
            newId = "L100001";
        } else {
            int num = Integer.parseInt(id.substring(1)) + 1;
            newId = "L" + num;
        }

        return newId;
    }
}