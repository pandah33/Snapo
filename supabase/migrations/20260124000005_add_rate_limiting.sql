-- Add rate limiting infrastructure

-- Create rate_limits table if not exists
CREATE TABLE IF NOT EXISTS public.rate_limits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    identifier TEXT NOT NULL,
    endpoint TEXT NOT NULL,
    window_key TEXT NOT NULL,
    request_count INTEGER DEFAULT 1 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
    UNIQUE(identifier, endpoint, window_key)
);

-- Create index for rate limit lookups
CREATE INDEX IF NOT EXISTS idx_rate_limits_lookup
ON public.rate_limits(identifier, endpoint, window_key);

-- Create auth_events table for authentication event logging
CREATE TABLE IF NOT EXISTS public.auth_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    identifier TEXT NOT NULL,
    event_type TEXT NOT NULL,
    success BOOLEAN NOT NULL,
    ip_address TEXT,
    metadata JSON,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_auth_events_identifier
ON public.auth_events(identifier, created_at);

-- Function to check rate limits
CREATE OR REPLACE FUNCTION check_rate_limit(
    p_identifier TEXT,
    p_endpoint TEXT,
    p_max_requests INTEGER DEFAULT 100,
    p_window_minutes INTEGER DEFAULT 1
)
RETURNS TABLE(allowed BOOLEAN, current_count INTEGER, reset_at TIMESTAMP WITH TIME ZONE)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_window_key TEXT;
    v_window_start TIMESTAMP WITH TIME ZONE;
    v_current_count INTEGER;
    v_reset_at TIMESTAMP WITH TIME ZONE;
BEGIN
    -- Calculate window key (e.g., "2026-01-24-15:30" for 1 minute windows)
    v_window_start := date_trunc('minute', now() - (EXTRACT(MINUTE FROM now())::INTEGER % p_window_minutes || ' minutes')::INTERVAL);
    v_window_key := to_char(v_window_start, 'YYYY-MM-DD-HH24:MI');
    v_reset_at := v_window_start + (p_window_minutes || ' minutes')::INTERVAL;

    -- Try to increment counter
    INSERT INTO public.rate_limits (identifier, endpoint, window_key, request_count, created_at)
    VALUES (p_identifier, p_endpoint, v_window_key, 1, now())
    ON CONFLICT (identifier, endpoint, window_key)
    DO UPDATE SET
        request_count = rate_limits.request_count + 1,
        created_at = now()
    RETURNING rate_limits.request_count INTO v_current_count;

    -- Check if limit exceeded
    RETURN QUERY SELECT
        (v_current_count <= p_max_requests) as allowed,
        v_current_count as current_count,
        v_reset_at as reset_at;
END;
$$;

-- Function to cleanup old rate limit entries
CREATE OR REPLACE FUNCTION cleanup_rate_limits()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_deleted_count INTEGER;
BEGIN
    -- Delete entries older than 1 hour
    DELETE FROM public.rate_limits
    WHERE created_at < now() - INTERVAL '1 hour';

    GET DIAGNOSTICS v_deleted_count = ROW_COUNT;
    RETURN v_deleted_count;
END;
$$;

COMMENT ON FUNCTION check_rate_limit IS 'Check and enforce rate limits for API endpoints';
COMMENT ON FUNCTION cleanup_rate_limits IS 'Remove old rate limit entries (call periodically)';
