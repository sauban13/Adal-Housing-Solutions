package com.adal.interiors.config;

import com.adal.interiors.model.MaterialSample;
import com.adal.interiors.model.Project;
import com.adal.interiors.model.RoomCategory;
import com.adal.interiors.model.Testimonial;
import com.adal.interiors.repository.MaterialSampleRepository;
import com.adal.interiors.repository.ProjectRepository;
import com.adal.interiors.repository.RoomCategoryRepository;
import com.adal.interiors.repository.TestimonialRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    private static final String PRICE_NOTE = "Price varies with site measurements";

    @Bean
    CommandLineRunner seedData(RoomCategoryRepository categoryRepo,
                               ProjectRepository projectRepo,
                               TestimonialRepository testimonialRepo,
                               MaterialSampleRepository materialRepo) {
        return args -> {
            if (categoryRepo.count() == 0) {
                categoryRepo.saveAll(List.of(
                        new RoomCategory("kitchen", "PVC & uPVC Modular Kitchens", "100% Waterproof & Termite-Proof",
                                "L-shaped, U-shaped, parallel & island modular kitchens crafted exclusively in durable PVC & uPVC boards with soft-close hardware.",
                                "images/kitchen-u-shape.jpg", 0, PRICE_NOTE, 28, 1),
                        new RoomCategory("living", "Living & PVC TV Units", "Fluted Panels & Statement Walls",
                                "Backlit UV marble-finish PVC TV consoles, fluted PVC louver walls & moisture-proof ceiling designs.",
                                "images/hero-living.jpg", 0, PRICE_NOTE, 34, 2),
                        new RoomCategory("bedroom", "Master Bedrooms", "Zero-Dampness Smart Interiors",
                                "Custom PVC & uPVC bedroom furniture, storage beds, headboards & wall paneling built to last.",
                                "images/hero-bedroom.jpg", 0, PRICE_NOTE, 26, 3),
                        new RoomCategory("wardrobe", "PVC & uPVC Wardrobes", "Rust-Free Sliding & Loft Storage",
                                "Floor-to-ceiling sliding and hinged uPVC wardrobes resistant to moisture, swelling, and termites.",
                                "images/wardrobe-sliding.jpg", 0, PRICE_NOTE, 31, 4),
                        new RoomCategory("dining", "Dining & Crockery Units", "Washable & Low Maintenance",
                                "Glass-front uPVC crockery showcases & display consoles designed for effortless everyday cleaning.",
                                "images/dining-unit.jpg", 0, PRICE_NOTE, 18, 5),
                        new RoomCategory("study", "Kids & Window Study", "Durable Space-Saving Corners",
                                "Custom PVC window seats with storage drawers, study desks, wall shelves & cozy kids setups.",
                                "images/window-study.jpg", 0, PRICE_NOTE, 16, 6)
                ));
            }

            if (projectRepo.count() == 0) {
                projectRepo.saveAll(List.of(
                        new Project("Royal Navy & Oak PVC L-Shaped Kitchen", "royal-navy-oak-kitchen",
                                "kitchen", "uPVC Modern Luxury", "Mango, Jamshedpur", 145, 5,
                                PRICE_NOTE, 0, "images/hero-kitchen.jpg",
                                "A bespoke L-shaped modular kitchen crafted exclusively with rigid PVC foam boards and matte uPVC shutters in deep navy and warm wood-grain finish—100% waterproof and termite-proof.",
                                "Rigid PVC Foam Board, Matte uPVC Shutters, UV Marble Sheet, Soft-Close Hardware",
                                "100% waterproof & zero-swelling PVC carcass|Termite-proof matte uPVC lower shutters|Warm 3000K under-cabinet LED profile|Easy-wipe stain-resistant backsplash",
                                true),
                        new Project("Fluted PVC Grand Living Room", "fluted-walnut-living-room",
                                "living", "PVC Contemporary", "Bistupur, Jamshedpur", 320, 6,
                                PRICE_NOTE, 0, "images/hero-living.jpg",
                                "Architectural living room featuring full-height fluted PVC wall louvers, a backlit UV marble-finish PVC TV console, and moisture-proof PVC false ceiling panels.",
                                "Fluted PVC Louver Panels, Rigid PVC Board, UV Marble PVC Sheet, PVC Ceiling Panels",
                                "Floating PVC TV console with concealed wiring|Damp-proof & termite-proof wall cladding|Layered cove & spotlight ceiling plan|Zero repainting low-maintenance finish",
                                true),
                        new Project("Serene Slate uPVC Master Suite", "serene-slate-master-suite",
                                "bedroom", "uPVC Minimal Luxury", "Kadma, Jamshedpur", 210, 5,
                                PRICE_NOTE, 0, "images/hero-bedroom.jpg",
                                "A tranquil bedroom crafted using high-density uPVC panels, wood-texture PVC wall slats, and floor-to-ceiling sliding uPVC wardrobe shutters built for zero dampness.",
                                "uPVC Profile System, Wood-Grain PVC Paneling, Tinted Glass, Rigid PVC Core",
                                "Floor-to-ceiling sliding uPVC wardrobe with loft|Moisture-resistant wall slat headboard|Custom PVC storage bed framing|Minimal floating uPVC vanity nook",
                                true),
                        new Project("Champagne & Teal uPVC U-Shaped Kitchen", "champagne-teal-u-kitchen",
                                "kitchen", "uPVC Contemporary", "Zakir Nagar, Jamshedpur", 160, 5,
                                PRICE_NOTE, 0, "images/kitchen-u-shape.jpg",
                                "Engineered for heavy daily Indian cooking with waterproof PVC base cabinets, glossy easy-wipe uPVC shutters, tall appliance tower, and deep stainless pull-outs.",
                                "Heavy-Duty PVC Board, High-Gloss uPVC Shutters, SS 304 Baskets, Soft-Close Channels",
                                "Built-in oven & microwave PVC tall unit|Chimney & hob aligned layout|100% washable oil-resistant shutters|Rust-free & termite-proof inner carcass",
                                true),
                        new Project("Bronze Glass uPVC Sliding Wardrobe", "bronze-glass-wardrobe",
                                "wardrobe", "uPVC Boutique", "Sonari, Jamshedpur", 110, 4,
                                PRICE_NOTE, 0, "images/wardrobe-sliding.jpg",
                                "Sleek sliding wardrobe fabricated with reinforced uPVC framing, bronze-tinted glass inserts, rigid PVC internal shelves, and smooth LED-lit hanging bays.",
                                "Reinforced uPVC Frame, Rigid PVC Shelves, Bronze Tinted Glass, Brushed Edge Pulls",
                                "Motion-sensor internal LED strips|100% damp-proof wall-facing carcass|Dedicated hanging & organizer bays|Full-height seamless uPVC loft doors",
                                true),
                        new Project("Lit uPVC Crockery & Dining Wall", "marble-dining-crockery",
                                "dining", "PVC Classic Modern", "Sakchi, Jamshedpur", 185, 4,
                                PRICE_NOTE, 0, "images/dining-unit.jpg",
                                "An inviting dining enclave highlighted by a custom PVC & uPVC fluted-glass crockery showcase with warm internal LED shelving and wipe-clean serving drawers.",
                                "uPVC Glass-Shutter Profile, Rigid PVC Foam Board, Fluted Glass, Matte PVC Finish",
                                "Backlit fluted-glass crockery showcase|Concealed PVC serving console drawers|Moisture-safe & easy to sanitize|Zero warping in humid weather",
                                true),
                        new Project("Fluted PVC TV Entertainment Wall", "walnut-tv-unit",
                                "living", "PVC Minimalist", "Mango, Jamshedpur", 130, 3,
                                PRICE_NOTE, 0, "images/tv-unit.jpg",
                                "A crisp architectural TV wall combining matte-taupe PVC storage drawers with vertical fluted PVC louvers, backlit UV marble sheet, and clean concealed routing.",
                                "Rigid PVC Board, Fluted PVC Louvers, UV Marble PVC Sheet, LED Strip Profile",
                                "Zero visible cables or set-top clutter|Push-to-open matte PVC drawers|Soft backlight reduces screen glare|Termite-proof long-life wall finish",
                                false),
                        new Project("Smart uPVC Kids Study & Storage Room", "smart-kids-study-bedroom",
                                "study", "PVC Space-Saving", "Adityapur, Jamshedpur", 155, 4,
                                PRICE_NOTE, 0, "images/kids-bedroom.jpg",
                                "Thoughtfully designed kids room built with safe, smooth-edged PVC & uPVC study desk, floating PVC bookshelves, soft sage finishes, and a compact storage bed.",
                                "Lead-Free PVC Foam Board, Matte uPVC Finish, Rounded Edge Trim, Soft-Close Hinges",
                                "Easy-wipe study counter for daily use|Under-bed waterproof storage drawers|Child-safe rounded PVC cabinet edges|Calm sage & wood-grain PVC tones",
                                false),
                        new Project("Built-In PVC Window Seat & Bookshelf", "window-seat-bookshelf",
                                "study", "PVC Custom Craft", "Old Purulia Road, Jamshedpur", 65, 3,
                                PRICE_NOTE, 0, "images/window-study.jpg",
                                "A signature ADAL Housing Solutions piece converting a bedroom window corner into a weather-resistant PVC & uPVC reading lounge with deep storage drawers and wall shelves.",
                                "Rigid PVC Board, uPVC Exterior-Grade Trim, Wood-Grain PVC Finish, Concealed Hinges",
                                "100% safe against window seepage & damp|Custom-fitted deep PVC drawer base|Tall backlit PVC book shelving columns|Clean flush finish tailored to site",
                                false)
                ));
            }

            if (testimonialRepo.count() == 0) {
                testimonialRepo.saveAll(List.of(
                        new Testimonial("Farhan Ahmad", "Zakir Nagar, Mango", "3 BHK Home", 5,
                                "We visited their showroom opposite Madina Garden and loved the waterproof PVC & uPVC finish quality. Our modular kitchen and wardrobes finished right on schedule.",
                                "PVC Modular Kitchen & Wardrobes"),
                        new Testimonial("Priya & Rohit Verma", "Bistupur", "2 BHK Apartment", 5,
                                "No dampness or termite worries at all! The fluted PVC TV wall and uPVC ceiling look super premium and stay clean with just a wipe.",
                                "PVC Full Home Interiors"),
                        new Testimonial("Nusrat Jahan", "Old Purulia Road", "3 BHK Residence", 5,
                                "Their custom PVC window seat and bookshelf unit handled our sunlit humid corner brilliantly. Solid finishing and smooth soft-close hardware.",
                                "uPVC Bedroom & Storage"),
                        new Testimonial("Sandeep Tiwari", "Kadma", "2 BHK Flat", 5,
                                "Great experience comparing PVC wall panels, uPVC shutters, and colors side by side at the showroom before site measurement.",
                                "uPVC Modular Kitchen")
                ));
            }

            if (materialRepo.count() == 0) {
                materialRepo.saveAll(List.of(
                        new MaterialSample("Obsidian Navy uPVC Matte", "uPVC Shutters", "Smooth Anti-Fingerprint",
                                "100% waterproof & termite-proof", "#102030", "#C89B3C",
                                "Signature deep navy uPVC shutter profile—ideal for modern modular kitchens, lower cabinets & statement TV units."),
                        new MaterialSample("Rigid PVC Foam Board", "Modular Carcass", "High-Density Solid Core",
                                "Zero swelling & zero dampness", "#D8D4CC", "#8C857B",
                                "Heavy-duty rigid PVC board engineered for kitchen cabinets, wardrobes, and humid areas with zero rot or termites."),
                        new MaterialSample("Fluted PVC Wood-Grain Louver", "Wall & Ceiling Panels", "3D Vertical Slat Texture",
                                "Zero painting & fire-retardant", "#6E4B32", "#3D2719",
                                "Rich wood-look fluted PVC panels delivering warm architectural depth for living rooms, TV walls & headboards."),
                        new MaterialSample("Calacatta UV Marble PVC Sheet", "TV & Kitchen Walls", "High-Gloss Seamless Sheet",
                                "Stain & moisture resistant", "#F1EFEA", "#B8B2A6",
                                "Stone-inspired glossy UV-coated PVC sheet perfect for backlit entertainment walls and seamless kitchen backsplashes."),
                        new MaterialSample("Warm Taupe uPVC Profile", "Wardrobes & Crockery", "Reinforced Hollow/Solid",
                                "Rust-free & warp-free seal", "#B8A99A", "#6D6257",
                                "Neutral uPVC framing and matte shutters crafted for smooth sliding wardrobes and glass-front crockery showcases."),
                        new MaterialSample("Sage Mist Soft-Matte PVC", "Kids & Study Units", "Low-Maintenance Wipe-Clean",
                                "Child-safe rounded-edge finish", "#8FA395", "#5C6F62",
                                "Fresh, gentle PVC finish ideal for contemporary study desks, wall shelves, and moisture-safe kids bedrooms.")
                ));
            }
        };
    }
}
