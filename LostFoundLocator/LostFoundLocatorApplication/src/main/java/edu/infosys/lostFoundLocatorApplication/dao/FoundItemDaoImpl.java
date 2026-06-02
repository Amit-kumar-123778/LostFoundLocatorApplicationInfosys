package edu.infosys.lostFoundLocatorApplication.dao;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

import edu.infosys.lostFoundLocatorApplication.bean.FoundItem;

@Repository
public class FoundItemDaoImpl implements FoundItemDao {

    @Autowired
    private FoundItemRepository repository;

    @Override
    public void saveFoundItem(FoundItem item) {
        repository.save(item);
    }

    @Override
    public List<FoundItem> getAllFoundItems() {
        return repository.findAll();
    }

    @Override
    public FoundItem getFoundItemById(String id) {
        Optional<FoundItem> optional = repository.findById(id);
        return optional.orElse(null);
    }

    @Override
    public void deleteFoundItemById(String id) {
        repository.deleteById(id);
    }

    @Override
    public List<FoundItem> getFoundItemsByUsername(String username) {
        return repository.findByUsername(username);
    }

    @Override
    public String getLastId() {
        return repository.findAll()
                .stream()
                .map(FoundItem::getFoundItemId)
                .max(String::compareTo)
                .orElse(null);
    }
    @Override
	public List<FoundItem> searchByKeyword(String keyword) {
	    return repository.searchByKeyword(keyword);
	}

	@Override
	public List<FoundItem> fuzzySearchBySoundex(String keyword) {
	    return repository.fuzzySearchBySoundex(keyword);
	}
   
}