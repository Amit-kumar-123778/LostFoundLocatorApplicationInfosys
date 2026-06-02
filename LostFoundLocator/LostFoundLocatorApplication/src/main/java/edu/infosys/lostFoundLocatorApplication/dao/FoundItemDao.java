package edu.infosys.lostFoundLocatorApplication.dao;

import java.util.List;
import edu.infosys.lostFoundLocatorApplication.bean.FoundItem;

public interface FoundItemDao {

	void saveFoundItem(FoundItem item);

	List<FoundItem> getAllFoundItems();

	FoundItem getFoundItemById(String id);

	void deleteFoundItemById(String id);

	List<FoundItem> getFoundItemsByUsername(String username);

	String getLastId();

	//List<FoundItem> searchByKeyword(String keyword);
	public List<FoundItem> searchByKeyword(String keyword);

	public List<FoundItem> fuzzySearchBySoundex(String keyword);
}