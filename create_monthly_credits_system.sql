-- Rozšíření user_credits tabulky o měsíční tracking
ALTER TABLE user_credits 
ADD COLUMN IF NOT EXISTS monthly_limit INTEGER DEFAULT 50,
ADD COLUMN IF NOT EXISTS monthly_used INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS last_reset_date DATE DEFAULT CURRENT_DATE;

-- Funkce pro reset měsíčních kreditů
CREATE OR REPLACE FUNCTION reset_monthly_credits()
RETURNS INTEGER AS $$
DECLARE
    reset_count INTEGER := 0;
BEGIN
    -- Resetuj kredity pro uživatele, kteří ještě neměli reset tento měsíc
    UPDATE user_credits 
    SET 
        monthly_used = 0,
        last_reset_date = CURRENT_DATE,
        balance = monthly_limit,
        updated_at = NOW()
    WHERE 
        last_reset_date < DATE_TRUNC('month', CURRENT_DATE)
        OR last_reset_date IS NULL;
    
    GET DIAGNOSTICS reset_count = ROW_COUNT;
    
    RETURN reset_count;
END;
$$ LANGUAGE plpgsql;

-- Funkce pro synchronizaci měsíčních limitů s předplatným
CREATE OR REPLACE FUNCTION sync_user_credits_with_subscription(p_user_id UUID, p_monthly_credits INTEGER)
RETURNS VOID AS $$
BEGIN
    -- Aktualizuj měsíční limit podle předplatného
    UPDATE user_credits 
    SET 
        monthly_limit = p_monthly_credits,
        -- Pokud je nový limit vyšší než současný zůstatek, přidej rozdíl
        balance = CASE 
            WHEN p_monthly_credits > balance THEN p_monthly_credits - monthly_used
            ELSE balance
        END,
        updated_at = NOW()
    WHERE user_id = p_user_id;
    
    -- Pokud uživatel nemá záznam, vytvoř ho
    INSERT INTO user_credits (user_id, balance, monthly_limit, monthly_used, last_reset_date)
    VALUES (p_user_id, p_monthly_credits, p_monthly_credits, 0, CURRENT_DATE)
    ON CONFLICT (user_id) DO NOTHING;
END;
$$ LANGUAGE plpgsql;

-- Funkce pro odečtení kreditů s kontrolou měsíčního limitu
CREATE OR REPLACE FUNCTION deduct_user_credits(p_user_id UUID, p_amount INTEGER)
RETURNS JSON AS $$
DECLARE
    current_balance INTEGER;
    current_used INTEGER;
    monthly_limit INTEGER;
    new_balance INTEGER;
    new_used INTEGER;
BEGIN
    -- Získej současný stav
    SELECT balance, monthly_used, monthly_limit 
    INTO current_balance, current_used, monthly_limit
    FROM user_credits 
    WHERE user_id = p_user_id;
    
    -- Zkontroluj jestli záznam existuje
    IF NOT FOUND THEN
        RETURN JSON_BUILD_OBJECT(
            'success', false, 
            'error', 'User credits not found'
        );
    END IF;
    
    -- Zkontroluj dostatek kreditů
    IF current_balance < p_amount THEN
        RETURN JSON_BUILD_OBJECT(
            'success', false, 
            'error', 'Insufficient credits',
            'current_balance', current_balance,
            'required', p_amount
        );
    END IF;
    
    -- Zkontroluj měsíční limit
    IF (current_used + p_amount) > monthly_limit THEN
        RETURN JSON_BUILD_OBJECT(
            'success', false, 
            'error', 'Monthly limit exceeded',
            'monthly_limit', monthly_limit,
            'monthly_used', current_used,
            'requested', p_amount
        );
    END IF;
    
    -- Odeči kredity
    new_balance := current_balance - p_amount;
    new_used := current_used + p_amount;
    
    UPDATE user_credits 
    SET 
        balance = new_balance,
        monthly_used = new_used,
        updated_at = NOW()
    WHERE user_id = p_user_id;
    
    RETURN JSON_BUILD_OBJECT(
        'success', true,
        'new_balance', new_balance,
        'monthly_used', new_used,
        'monthly_limit', monthly_limit
    );
END;
$$ LANGUAGE plpgsql;

-- Vytvoř cron job pro měsíční reset (pokud je dostupné pg_cron)
-- SELECT cron.schedule('monthly-credits-reset', '0 0 1 * *', 'SELECT reset_monthly_credits();');

-- Aktualizuj existující záznamy
UPDATE user_credits 
SET 
    monthly_limit = COALESCE(monthly_limit, 50),
    monthly_used = COALESCE(monthly_used, 0),
    last_reset_date = COALESCE(last_reset_date, CURRENT_DATE);

-- Nastav výchozí hodnoty pro nové uživatele
ALTER TABLE user_credits 
ALTER COLUMN monthly_limit SET DEFAULT 50,
ALTER COLUMN monthly_used SET DEFAULT 0,
ALTER COLUMN last_reset_date SET DEFAULT CURRENT_DATE; 