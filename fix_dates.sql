-- Fix trip day dates - update days 2,3,4 to correct 2026 dates
UPDATE trip_days SET day_date = '2026-02-14' WHERE trip_id = 1 AND sort_order = 2;
UPDATE trip_days SET day_date = '2026-02-15' WHERE trip_id = 1 AND sort_order = 3;
UPDATE trip_days SET day_date = '2026-02-16' WHERE trip_id = 1 AND sort_order = 4;

-- Verify
SELECT sort_order, title, day_date FROM trip_days WHERE trip_id = 1 ORDER BY sort_order;
