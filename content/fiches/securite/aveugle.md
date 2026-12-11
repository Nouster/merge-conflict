---
mot: AVEUGLE
titre: Injection aveugle
niveau: 2
voir_aussi: [SQLI, TIMING, PLACEHOLDER]
docs:
  - titre: PortSwigger – Blind SQL injection
    url: https://portswigger.net/web-security/sql-injection/blind
defis:
  - affirmation: "Sans message d'erreur affiché, une injection est inexploitable."
    reponse: faux
    explication: "Elle se devine au temps ou au comportement."
    phrase: "Sans message d'erreur, une injection reste exploitable."
  - affirmation: "Une injection aveugle extrait les données un bit à la fois."
    reponse: vrai
    explication: "Lentement, mais sûrement."
    phrase: "Une injection aveugle extrait les données un bit à la fois."
---

## Définition

Dans une injection **aveugle**, la page n'affiche ni erreur ni résultat. L'attaquant pose des questions **oui ou non** et lit la réponse au **comportement** (page différente) ou au **temps** (`SLEEP(5)`). Il extrait ainsi la base, un bit à la fois.

## Analogie

Deviner un mot en jouant au jeu du « chaud ou froid ».

## En pratique

```sql
CREATE TABLE comptes (login TEXT, mdp TEXT);
INSERT INTO comptes VALUES ('admin', 'secret');
-- Question oui ou non : la première lettre du mot de passe est-elle « s » ?
SELECT COUNT(*) FROM comptes WHERE login = 'admin' AND substr(mdp, 1, 1) = 's';
```

## Pièges courants

- Cacher les erreurs SQL et croire la faille corrigée.
- Ignorer une requête qui met anormalement longtemps à répondre.

## À retenir

- Sans message d'erreur, une injection reste exploitable.
- Une injection aveugle extrait les données un bit à la fois.
