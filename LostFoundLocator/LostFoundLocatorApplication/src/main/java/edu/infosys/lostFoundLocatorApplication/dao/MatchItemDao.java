package edu.infosys.lostFoundLocatorApplication.dao;

import java.util.List;
import edu.infosys.lostFoundLocatorApplication.bean.MatchItem;

public interface MatchItemDao {

    void saveMatchItem(MatchItem item);

    List<MatchItem> getAllMatchItems();

    List<MatchItem> getMatchesByLostUser(String username);

    List<MatchItem> getMatchesByFoundUser(String username);
}