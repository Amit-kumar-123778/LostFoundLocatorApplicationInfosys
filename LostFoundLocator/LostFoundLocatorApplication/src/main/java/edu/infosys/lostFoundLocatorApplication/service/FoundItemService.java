package edu.infosys.lostFoundLocatorApplication.service;

import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import edu.infosys.lostFoundLocatorApplication.bean.FoundItem;
import edu.infosys.lostFoundLocatorApplication.dao.FoundItemDao;
import edu.infosys.lostFoundLocatorApplication.bean.FoundItemDTO;
import edu.infosys.lostFoundLocatorApplication.bean.LostItem;
@Service
public class FoundItemService {

	@Autowired
	private FoundItemDao foundItemDao;

	public void saveFoundItem(FoundItem item) {
		foundItemDao.saveFoundItem(item);
	}

	public List<FoundItem> getAllFoundItems() {
		return foundItemDao.getAllFoundItems();
	}

	public FoundItem getFoundItemById(String id) {
		return foundItemDao.getFoundItemById(id);
	}

	public void deleteFoundItemById(String id) {
		foundItemDao.deleteFoundItemById(id);
	}

	public List<FoundItem> getFoundItemsByUsername(String username) {
		return foundItemDao.getFoundItemsByUsername(username);
	}

	public String generateFoundItemId() {
		String newId = "";
		String id = foundItemDao.getLastId();

		if (id == null) {
			newId = "F100001";
		} else {
			int num = Integer.parseInt(id.substring(1)) + 1;
			newId = "F" + num;
		}

		return newId;
	}

	// Combined smart search (LIKE + SOUNDEX)
	private List<FoundItemDTO> smartSearch(String keyword) {

		List<FoundItem> keywordResults = foundItemDao.searchByKeyword(keyword);
		List<FoundItem> soundexResults = foundItemDao.fuzzySearchBySoundex(keyword);

		// Merge both lists without duplicates (using FoundItem ID)
		Map<String, FoundItemDTO> merged = new LinkedHashMap<String, FoundItemDTO>();

		keywordResults.forEach(f -> merged.put(f.getFoundItemId(), new FoundItemDTO(f)));
		soundexResults.forEach(f -> merged.put(f.getFoundItemId(), new FoundItemDTO(f)));

		return new ArrayList<FoundItemDTO>(merged.values());
	}

	public List<FoundItemDTO> collectFoundItems(LostItem lostItem) {

		TreeSet<FoundItemDTO> itemSet = new TreeSet<FoundItemDTO>();

		itemSet.addAll(smartSearch(lostItem.getLostItemName()));
		itemSet.addAll(smartSearch(lostItem.getCategory()));
		itemSet.addAll(smartSearch(lostItem.getColor()));

		return new ArrayList<FoundItemDTO>(itemSet);
	}
}