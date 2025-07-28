-- Vytvoření tabulky user_credits (pokud neexistuje)
CREATE TABLE IF NOT EXISTS user_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  balance INTEGER NOT NULL DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Index pro rychlé vyhledávání podle user_id
CREATE INDEX IF NOT EXISTS user_credits_user_id_idx ON user_credits(user_id);

-- RLS politiky
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;

-- Politika pro čtení vlastních kreditů
CREATE POLICY IF NOT EXISTS "Users can read own credits" ON user_credits
FOR SELECT USING (auth.uid() = user_id);

-- Politika pro aktualizaci vlastních kreditů (pro aplikaci)
CREATE POLICY IF NOT EXISTS "Users can update own credits" ON user_credits
FOR UPDATE USING (auth.uid() = user_id);

-- Politika pro vkládání vlastních kreditů
CREATE POLICY IF NOT EXISTS "Users can insert own credits" ON user_credits
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Funkce pro aktualizaci updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pro automatickou aktualizaci updated_at
DROP TRIGGER IF EXISTS update_user_credits_updated_at ON user_credits;
CREATE TRIGGER update_user_credits_updated_at
    BEFORE UPDATE ON user_credits
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Příklad vytvoření počátečních kreditů pro existující uživatele
-- (spustí se pouze pokud uživatel ještě nemá kredity)
INSERT INTO user_credits (user_id, balance)
SELECT id, 10 FROM auth.users 
WHERE id NOT IN (SELECT user_id FROM user_credits)
ON CONFLICT (user_id) DO NOTHING;
