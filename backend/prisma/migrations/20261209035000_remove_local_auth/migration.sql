-- Drop local auth tables (usuarios gestionados ahora por Supabase Auth)
PRAGMA foreign_keys=OFF;
DROP TABLE IF EXISTS "PasswordResetToken";
DROP TABLE IF EXISTS "User";
PRAGMA foreign_keys=ON;
