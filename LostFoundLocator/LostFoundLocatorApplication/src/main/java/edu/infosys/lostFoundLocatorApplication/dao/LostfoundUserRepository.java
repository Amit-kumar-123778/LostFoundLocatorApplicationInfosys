package edu.infosys.lostFoundLocatorApplication.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.*;

import edu.infosys.lostFoundLocatorApplication.bean.LostfoundUser;

public interface LostfoundUserRepository extends JpaRepository<LostfoundUser,String> {

	@Query("SELECT a from LostfoundUser a where a.role='student'")
	public List<LostfoundUser> getAllStudents();
}