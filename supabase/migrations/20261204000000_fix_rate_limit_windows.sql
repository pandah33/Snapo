-- Fix check_rate_limit windows longer than one hour (spec 005, AC6).
-- The previous version aligned windows with EXTRACT(MINUTE FROM now()) % p_window_minutes, which only
-- works for windows that divide an hour: a 1440-minute (daily) window restarted every hour.
-- Windows are now aligned on the Unix epoch, so a 1440-minute window is a UTC calendar day.
-- 1-minute windows (existing callers) behave exactly as before.

CREATE OR REPLACE FUNCTION check_rate_limit(
    p_identifier TEXT,
    p_endpoint TEXT,
    p_max_requests INTEGER DEFAULT 100,
    p_window_minutes INTEGER DEFAULT 1
)
RETURNS TABLE(allowed BOOLEAN, current_count INTEGER, reset_at TIMESTAMP WITH TIME ZONE)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_window_seconds BIGINT := GREATEST(p_window_minutes, 1)::BIGINT * 60;
    v_window_start TIMESTAMP WITH TIME ZONE;
    v_window_key TEXT;
    v_current_count INTEGER;
BEGIN
    v_window_start := to_timestamp(floor(extract(epoch FROM now()) / v_window_seconds) * v_window_seconds);
    v_window_key := to_char(v_window_start AT TIME ZONE 'UTC', 'YYYY-MM-DD-HH24:MI');

    INSERT INTO public.rate_limits (identifier, endpoint, window_key, request_count, created_at)
    VALUES (p_identifier, p_endpoint, v_window_key, 1, now())
    ON CONFLICT (identifier, endpoint, window_key)
    DO UPDATE SET
        request_count = rate_limits.request_count + 1,
        created_at = now()
    RETURNING rate_limits.request_count INTO v_current_count;

    RETURN QUERY SELECT
        (v_current_count <= p_max_requests) AS allowed,
        v_current_count AS current_count,
        v_window_start + make_interval(secs => v_window_seconds) AS reset_at;
END;
$$;

-- Keep counters for a full day so daily windows are not reset by cleanup.
CREATE OR REPLACE FUNCTION cleanup_rate_limits()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_deleted_count INTEGER;
BEGIN
    DELETE FROM public.rate_limits
    WHERE created_at < now() - INTERVAL '25 hours';
    GET DIAGNOSTICS v_deleted_count = ROW_COUNT;
    RETURN v_deleted_count;
END;
$$;
