---
mot: OLTP
titre: OLTP
niveau: 3
voir_aussi: [OLAP, LATENCY]
docs:
  - titre: Documentation PostgreSQL – Contrôle de concurrence (MVCC)
    url: https://www.postgresql.org/docs/current/mvcc.html
defis:
  - affirmation: "Une analyse lourde sur des années est sans effet sur une base OLTP."
    reponse: faux
    explication: "Elle ralentit les transactions : on déporte ces analyses vers un entrepôt (OLAP)."
    phrase: "Lancer des analyses lourdes (sommes sur des années) sur la base OLTP : elles ralentissent les transactions."
  - affirmation: "OLTP désigne beaucoup de petites transactions simultanées, avec une latence faible."
    reponse: vrai
    explication: "Commandes, paiements : chaque transaction lit ou écrit peu de lignes."
    phrase: "OLTP = beaucoup de petites transactions."
---

## Définition

**OLTP** (traitement transactionnel en ligne) désigne une charge de travail faite de **beaucoup de petites transactions** simultanées : commandes, paiements, mises à jour. Chacune lit ou écrit peu de lignes et doit répondre vite.

## Analogie

Une caisse de supermarché : beaucoup de clients, chacun passe vite. Une caisse ne fait pas l'inventaire annuel.

## En pratique

```text
charge OLTP typique
- milliers de transactions par seconde
- chacune : 1 à 5 lignes lues ou écrites
- réponse attendue : quelques millisecondes
```

## Pièges courants

- Lancer des analyses lourdes (sommes sur des années) sur la base OLTP : elles ralentissent les transactions.
- Confondre OLTP et OLAP : OLAP lit peu de requêtes, mais de très gros volumes.

## À retenir

- OLTP = beaucoup de petites transactions.
- Index et lignes courtes pour rester rapide.
- Les analyses lourdes vont vers un entrepôt, OLAP.
