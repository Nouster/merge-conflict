---
mot: LIMIT
titre: "Limite"
niveau: 1
voir_aussi: ["ROW", "SELECT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "LIMIT 10 renvoie au maximum dix lignes."
    reponse: vrai
    explication: "La clause coupe le résultat après dix lignes."
    phrase: "Borne la quantité récupérée"
  - affirmation: "LIMIT 10 renvoie toujours la table entière."
    reponse: faux
    explication: "Il coupe le résultat au nombre demandé."
    phrase: "Une limite vide tous les résultats."
---

## Définition

Valeur qui **plafonne** le nombre de lignes ou d'éléments récupérés. Sans elle, une requête peut renvoyer toute une table.

## Analogie

Comme un panier qui ne peut contenir que vingt pommes.

## En pratique

```text
-- ne renvoie que les 10 premières lignes
SELECT * FROM users LIMIT 10;
```

## Pièges courants

- Une limite vide tous les résultats.
- LIMIT n'existe que dans le code Java.

## À retenir

- Borne la quantité récupérée
- Allège les grosses tables
