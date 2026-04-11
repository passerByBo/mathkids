insert into topics (id, title_zh, emoji, description, sort_order) values
  ('add10',   '10 以内加法', '➕', '学习 10 以内的加法', 1),
  ('sub10',   '10 以内减法', '➖', '学习 10 以内的减法', 2),
  ('compare', '比大小',      '⚖️', '比较两个数的大小',   3),
  ('count',   '数数',        '🔢', '数一数有多少个',     4)
on conflict (id) do update set
  title_zh = excluded.title_zh,
  emoji = excluded.emoji,
  description = excluded.description,
  sort_order = excluded.sort_order;
