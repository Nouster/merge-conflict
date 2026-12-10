---
mot: SQLI
titre: Injection SQL
niveau: 2
voir_aussi: [PLACEHOLDER, CONCATENER, AVEUGLE]
docs:
  - titre: OWASP – SQL Injection Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Échapper les apostrophes suffit à empêcher l'injection SQL."
    reponse: faux
    explication: "Les requêtes préparées sont la vraie parade."
    phrase: "Les requêtes préparées sont la vraie parade."
  - affirmation: "Une injection SQL peut lire toute la base, pas seulement la table visée."
    reponse: vrai
    explication: "Avec `UNION SELECT`."
    phrase: "Une injection SQL peut lire toute la base."
---

## Définition

Une **injection SQL** glisse du **code SQL** dans une saisie, qui est collée telle quelle dans une requête. `' OR 1=1 --` dans un identifiant peut ouvrir une session sans mot de passe, ou lire toute la base. La parade : les **requêtes préparées**, où la valeur ne peut plus changer le sens de la requête.

## Analogie

Un formulaire où l'on écrit « Monsieur Dupont, et donnez-lui aussi la caisse » sur la ligne du nom.

## En pratique

```sql
CREATE TABLE comptes (login TEXT, mdp TEXT);
INSERT INTO comptes VALUES ('admin', 'secret');
-- Saisie de l'attaquant collée dans la requête : ' OR 1=1 --
SELECT * FROM comptes WHERE login = '' OR 1=1 --' AND mdp = 'x';
```

## Pièges courants

- Échapper les apostrophes à la main au lieu de préparer la requête.
- Afficher les erreurs SQL à l'utilisateur : elles guident l'attaquant.

## À retenir

- Une injection SQL peut lire toute la base.
- Les requêtes préparées sont la vraie parade.
