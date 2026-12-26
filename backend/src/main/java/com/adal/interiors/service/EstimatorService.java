package com.adal.interiors.service;

import com.adal.interiors.dto.EstimateLineItem;
import com.adal.interiors.dto.EstimateRequest;
import com.adal.interiors.dto.EstimateResponse;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class EstimatorService {

    private static final String PRICE_POLICY = "Price varies with site measurements";

    private record BaseRoom(String label, String note, int baseWeeks) {}
    private record TierConfig(String label, int extraWeeks) {}

    private static final Map<String, BaseRoom> ROOM_CATALOG = Map.of(
            "kitchen", new BaseRoom("PVC & uPVC Modular Kitchen", "100% waterproof rigid PVC carcass, uPVC shutters & soft-close channels", 3),
            "wardrobes", new BaseRoom("PVC & uPVC Wardrobes", "Floor-to-ceiling damp-proof sliding or hinged loft storage", 2),
            "tv-unit", new BaseRoom("Living Room & PVC TV Unit", "Fluted PVC louvers, UV marble-finish sheet & concealed wiring", 2),
            "bedroom", new BaseRoom("Master Bedroom PVC/uPVC Suite", "Moisture-proof storage bed, headboard panels & vanity unit", 2),
            "dining", new BaseRoom("Dining & uPVC Crockery Unit", "Glass-front uPVC display showcase & wipe-clean console", 2),
            "ceiling", new BaseRoom("PVC False Ceiling & Lighting", "Waterproof interlocking PVC ceiling panels & warm cove lights", 2),
            "kids-study", new BaseRoom("Kids Room / PVC Study Unit", "Lead-free smooth-edge PVC desk, shelves & storage corner", 2)
    );

    private static final Map<String, String> VALID_HOME_TYPES = Map.of(
            "1 BHK", "1 BHK",
            "2 BHK", "2 BHK",
            "3 BHK", "3 BHK",
            "4 BHK / Villa", "4 BHK / Villa",
            "Single Room", "Single Room"
    );

    private static final Map<String, TierConfig> FINISH_TIERS = Map.of(
            "essential", new TierConfig("Rigid PVC Standard Series", 0),
            "premium", new TierConfig("uPVC Matte / High-Gloss Series", 1),
            "signature", new TierConfig("Designer Fluted PVC & UV Marble", 2)
    );

    public EstimateResponse calculate(EstimateRequest request) {
        String homeType = VALID_HOME_TYPES.getOrDefault(request.homeType(), "2 BHK");
        String tierKey = request.finishTier().toLowerCase(Locale.ROOT);
        TierConfig tier = FINISH_TIERS.getOrDefault(tierKey, FINISH_TIERS.get("premium"));

        int maxRoomWeeks = 3;
        List<EstimateLineItem> lineItems = new ArrayList<>();

        Set<String> uniqueRooms = new LinkedHashSet<>(request.rooms());
        for (String roomKey : uniqueRooms) {
            BaseRoom room = ROOM_CATALOG.get(roomKey.toLowerCase(Locale.ROOT));
            if (room == null) continue;
            maxRoomWeeks = Math.max(maxRoomWeeks, room.baseWeeks());
            lineItems.add(new EstimateLineItem(roomKey, room.label(), room.note(), 0, 0));
        }

        if (lineItems.isEmpty()) {
            BaseRoom fallback = ROOM_CATALOG.get("kitchen");
            lineItems.add(new EstimateLineItem("kitchen", fallback.label(), fallback.note(), 0, 0));
        }

        int estimatedWeeks = Math.min(12, Math.max(3, maxRoomWeeks + (lineItems.size() > 3 ? 2 : 1) + tier.extraWeeks()));

        return new EstimateResponse(
                homeType,
                tierKey,
                tier.label(),
                0,
                0,
                PRICE_POLICY,
                estimatedWeeks,
                lineItems,
                "We work exclusively with waterproof, termite-proof PVC & uPVC materials. Final price varies with site measurements—book a free visit for an exact quote."
        );
    }
}
