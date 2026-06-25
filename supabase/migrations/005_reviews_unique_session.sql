-- Une seule review par session (évite les doublons en cas de double-clic
-- ou de double appel à /api/sessions/complete), et permet l'upsert
-- onConflict: 'session_id' utilisé par cette route.
alter table reviews add constraint reviews_session_id_key unique (session_id);
