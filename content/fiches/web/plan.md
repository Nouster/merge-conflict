---
mot: PLAN
titre: "Plan"
niveau: 2
voir_aussi: [THREAD, GUAVA]
docs:
  - titre: "Apache JMeter"
    url: https://jmeter.apache.org/
defis:
  - affirmation: "Lancer un test de charge sur une production sans accord peut la faire tomber."
    reponse: vrai
    explication: "Un test de charge envoie un grand nombre de requêtes : il faut un environnement dédié."
    phrase: "Lancer un test de charge sur une production sans accord peut la faire tomber."
  - affirmation: "Un Test Plan JMeter produit toujours un rapport à l'écran, même sans listener."
    reponse: faux
    explication: "Les résultats sont recueillis par les listeners ; sans eux, aucun rapport n'apparaît."
    phrase: "Un Test Plan sans listener ne produit aucun rapport visible à l'écran."
---

## Définition

Dans **JMeter**, un Test Plan est la racine d'un scénario de test : il contient les groupes de threads, les requêtes HTTP et les rapports.

## Analogie

La feuille de route d'un essai qu'on peut rejouer à volonté, à l'identique.

## En pratique

```text
Test Plan
 └─ Thread Group (50 utilisateurs)
     └─ HTTP Request GET /api/produits
```

## Pièges courants

- Lancer un test de charge sur une production sans accord peut la faire tomber.
- Un Test Plan sans listener ne produit aucun rapport visible à l'écran.

## À retenir

- Test Plan = racine d'un scénario de charge.
- Il s'enregistre dans un fichier .jmx, au format XML.
