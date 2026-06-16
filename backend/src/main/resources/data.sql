-- Saffron & Spice Seed Data

-- 1. SEED CATALOG (IF EMPTY)
INSERT INTO food_items (name, description, price, category, icon, available) 
SELECT 'Butter Chicken', 'Rich creamy tomato gravy with tender grilled chicken pieces', 15.00, 'Curries', 'restaurant', TRUE
WHERE NOT EXISTS (SELECT 1 FROM food_items WHERE name = 'Butter Chicken');

INSERT INTO food_items (name, description, price, category, icon, available) 
SELECT 'Garlic Naan', 'Tandoor baked flatbread seasoned with minced garlic and butter', 3.00, 'Breads', 'bakery_dining', TRUE
WHERE NOT EXISTS (SELECT 1 FROM food_items WHERE name = 'Garlic Naan');

INSERT INTO food_items (name, description, price, category, icon, available) 
SELECT 'Veg Biryani', 'Aromatic basmati rice cooked with assortments of fresh vegetables and exotic spices', 12.00, 'Rice Dishes', 'dining', TRUE
WHERE NOT EXISTS (SELECT 1 FROM food_items WHERE name = 'Veg Biryani');

INSERT INTO food_items (name, description, price, category, icon, available) 
SELECT 'Mango Lassi', 'Chilled yogurt smoothie blended with sweet mango pulp', 4.50, 'Beverages', 'local_cafe', TRUE
WHERE NOT EXISTS (SELECT 1 FROM food_items WHERE name = 'Mango Lassi');
