package com.adal.interiors.repository;

import com.adal.interiors.model.RoomCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RoomCategoryRepository extends JpaRepository<RoomCategory, Long> {
    List<RoomCategory> findAllByOrderByDisplayOrderAsc();
}
