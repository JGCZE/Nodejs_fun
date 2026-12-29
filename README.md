# Node Fullstack Fun

Projekt pro zábavu, na kterém se učím fullstack vývoj v Node.js a TypeScriptu.

- **frontend/**: React, Vite, Tailwind CSS, shadcn/ui
- **backend/**: Express, Zod, Helmet

## Plán

- [ ] Načíst data z ukázkového API (JSONPlaceholder) a zobrazit je
- [ ] Naformátovat je, uložit do PostgreSQL a načítat z databáze
- [ ] Zkusit zajímavější data, např. polohy letadel

## Spuštění

Vyžaduje Node.js 22 LTS nebo 24+.

```bash
nvm use
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000/api/health

Backend funguje i bez `.env`. Vlastní hodnoty nastavíš přes `cp backend/.env.example backend/.env`.
Při změně `PORT` uprav i proxy ve `frontend/vite.config.ts`.

## Databáze

PostgreSQL 19

| Příkaz              | Popis                                 |
| ------------------- | ------------------------------------- |
| `npm run db:start`  | Zapne databázi                        |
| `npm run db:stop`   | Vypne databázi, data zůstanou uložená |
| `npm run db:status` | Ukáže, jestli databáze běží           |

Připojení v TablePlus: host `localhost`, port `5432`, uživatel je jméno účtu na Macu, bez hesla.

## Jak je propojený frontend s backendem

Frontend volá relativní adresy, např. `/api/hello-world`. Vite je při vývoji přepošle na backend
(`server.proxy` ve `frontend/vite.config.ts`), takže není potřeba řešit CORS.

Proxy funguje jen při vývoji. V produkci musí `/api` na backend směrovat hosting nebo reverse proxy.

## Příkazy

| Příkaz                             | Popis                                               |
| ---------------------------------- | --------------------------------------------------- |
| `npm run dev`                      | Spustí frontend i backend                           |
| `npm run build`                    | Produkční build obou částí                          |
| `npm run lint`                     | ESLint                                              |
| `npm run typecheck`                | Kontrola typů                                       |
| `npm install <balíček> -w backend` | Přidá závislost do backendu (obdobně `-w frontend`) |

Komponentu shadcn přidáš ze složky `frontend`: `npx shadcn@latest add card`
