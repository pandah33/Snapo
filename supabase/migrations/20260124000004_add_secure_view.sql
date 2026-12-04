-- Create secure view that hides correct answers until hand is answered
CREATE OR REPLACE VIEW game_hands_secure AS
SELECT
    id,
    user_id,
    session_id,
    created_at,
    answered_at,
    street,
    spot_type,
    stack_bb,
    hero_position,
    villain_position,
    num_players,
    facing_action,
    facing_amount_bb,
    hand_notation,
    board_cards,
    pot_bb,
    user_action,
    user_sizing_bb,
    is_correct,
    -- Only show correct answer and explanation after user has answered
    CASE
        WHEN answered_at IS NOT NULL THEN correct_action
        ELSE NULL
    END AS correct_action,
    CASE
        WHEN answered_at IS NOT NULL THEN correct_sizing_bb
        ELSE NULL
    END AS correct_sizing_bb,
    CASE
        WHEN answered_at IS NOT NULL THEN explanation
        ELSE NULL
    END AS explanation
FROM game_hands;

-- Grant access to authenticated users
GRANT SELECT ON game_hands_secure TO authenticated;

COMMENT ON VIEW game_hands_secure IS 'Secure view of game_hands that hides correct answers until after user has answered';
