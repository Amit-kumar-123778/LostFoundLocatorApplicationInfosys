package edu.infosys.lostFoundLocatorApplication.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import edu.infosys.lostFoundLocatorApplication.bean.MatchItem;
import edu.infosys.lostFoundLocatorApplication.bean.MatchItemId;
import java.util.List;

public interface MatchItemRepository extends JpaRepository<MatchItem, MatchItemId>{

    List<MatchItem> findByLostUsername(String username);

    List<MatchItem> findByFoundUsername(String username);
}