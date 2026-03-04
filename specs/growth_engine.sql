-- Growth Engine: Waitlist and Referral Logic

CREATE TABLE public.waitlist (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    referral_code TEXT UNIQUE NOT NULL DEFAULT substring(md5(random()::text) from 1 for 8),
    referrer_id UUID REFERENCES public.waitlist(id),
    referral_count INTEGER DEFAULT 0,
    score INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Function to join waitlist with referral
CREATE OR REPLACE FUNCTION public.join_waitlist_with_referral(
    user_email TEXT,
    ref_code TEXT DEFAULT NULL
)
RETURNS VOID AS $$
DECLARE
    ref_id UUID;
BEGIN
    -- Find referrer if ref_code is provided
    IF ref_code IS NOT NULL THEN
        SELECT id INTO ref_id FROM public.waitlist WHERE referral_code = ref_code;
    END IF;

    -- Insert new user into waitlist
    INSERT INTO public.waitlist (email, referrer_id)
    VALUES (user_email, ref_id)
    ON CONFLICT (email) DO NOTHING;

    -- If referrer exists, bump their score and count
    IF ref_id IS NOT NULL THEN
        UPDATE public.waitlist
        SET referral_count = referral_count + 1,
            score = score + 100
        WHERE id = ref_id;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- View/Function for rank calculation
CREATE OR REPLACE FUNCTION public.get_waitlist_rank(user_email TEXT)
RETURNS TABLE (
    rank BIGINT,
    total_count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    WITH RankedWaitlist AS (
        SELECT 
            email,
            RANK() OVER (ORDER BY score DESC, created_at ASC) as user_rank
        FROM public.waitlist
    )
    SELECT 
        user_rank,
        (SELECT COUNT(*) FROM public.waitlist)
    FROM RankedWaitlist
    WHERE email = user_email;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
