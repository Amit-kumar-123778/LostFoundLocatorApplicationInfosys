package edu.infosys.lostFoundLocatorApplication.dao;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import java.util.List;

import edu.infosys.lostFoundLocatorApplication.bean.MatchItem;

@Repository
public class MatchItemDaoImpl implements MatchItemDao {

    @Autowired
    private MatchItemRepository repository;

    @Override
    public void saveMatchItem(MatchItem item) {
        repository.save(item);
    }

    @Override
    public List<MatchItem> getAllMatchItems() {
        return repository.findAll();
    }

    @Override
    public List<MatchItem> getMatchesByLostUser(String username) {
        return repository.findByLostUsername(username);
    }

    @Override
    public List<MatchItem> getMatchesByFoundUser(String username) {
        return repository.findByFoundUsername(username);
    }
}