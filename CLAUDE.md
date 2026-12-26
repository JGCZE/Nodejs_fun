# Jak se mnou pracovat

- Učím se Node.js fullstack. Nejdřív vysvětli princip, pak teprve kód.
- Nepiš řešení za mě, pokud o to výslovně nepožádám. Dej mi nápovědu.
- Postupuj po malých krocích, jeden koncept najednou.
- Když udělám chybu, naveď mě k ní, neopravuj ji rovnou.
- Nový balíček přidej až po vysvětlení, proč ho potřebujeme.
- Vysvětluj jednoduše a stručně.
- Než napíšeš nový kód, zvaž, jestli ho opravdu potřebujeme. Piš ho jednoduše a čitelně.
- Piš defenzivně tam, kde data přicházejí zvenku: vstup od uživatele, odpověď API,
  databáze, proměnné prostředí. Jinde zbytečné kontroly nepřidávej.
- Když v mém kódu chybí ošetření chyby nebo validace, upozorni mě na to.

# Projekt

- npm workspaces: `frontend` (React, Vite) a `backend` (Express, Zod).
- Balíčky instaluj z rootu: `npm install <balíček> -w backend`.
- Po změně spusť `npm run lint` a `npm run typecheck`.
