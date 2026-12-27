---
mot: PHANTOM
titre: "Lecture fantôme"
niveau: 3
voir_aussi: ["AUDIT", "PREFIXES"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "SERIALIZABLE empêche les lectures fantômes, au prix de verrous."
    reponse: vrai
    explication: "Les transactions se comportent comme si elles étaient séquentielles."
    phrase: "De nouvelles lignes apparaissent"
  - affirmation: "Une lecture fantôme est une ligne modifiée par une autre transaction."
    reponse: faux
    explication: "Ici ce sont de nouvelles lignes qui apparaissent."
    phrase: "Concerne seulement les lignes modifiées"
---

## Définition

Anomalie d'isolation où une requête relue **voit de nouvelles lignes** ajoutées par une autre transaction.

## Analogie

Comme recompter les places d'une salle : quelqu'un est arrivé entre les deux comptages.

## En pratique

```text
SELECT COUNT(*) FROM commande WHERE statut = 'NEW';
-- une autre transaction insère une ligne ici
SELECT COUNT(*) FROM commande WHERE statut = 'NEW'; -- résultat différent
```

## Pièges courants

- Concerne seulement les lignes modifiées
- SERIALIZABLE n'est jamais utile

## À retenir

- De nouvelles lignes apparaissent
- SERIALIZABLE l'empêche
