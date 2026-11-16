-- Migración v13 — Horario de agenda personal de cada persona del equipo.
-- Correr en Supabase → SQL Editor ANTES de subir esta versión del portal.
--
-- Cada implementador/a elige desde qué hora y hasta qué hora (hora de Argentina) los
-- clientes pueden agendar reuniones con él/ella. Antes estaba fijo de 9 a 18 para todos;
-- quienes ya existen quedan con 9 a 18, como funcionaban hasta ahora.
--   hora_inicio: primer turno posible (ej. 9 → 09:00)
--   hora_fin:    la reunión tiene que terminar a esta hora (ej. 18 → último turno 17:00)

alter table equipo
  add column if not exists hora_inicio smallint not null default 9,
  add column if not exists hora_fin    smallint not null default 18;

alter table equipo drop constraint if exists equipo_horario_check;
alter table equipo
  add constraint equipo_horario_check
  check (hora_inicio between 0 and 23 and hora_fin between 1 and 24 and hora_inicio < hora_fin);
