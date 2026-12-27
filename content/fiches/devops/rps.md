---
mot: RPS
titre: "Requêtes par seconde"
niveau: 3
voir_aussi: [RESILIENCE, COLDSTART, SHARD]
docs:
  - titre: "Google SRE – Requêtes par seconde"
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Le RPS se lit avec la latence."
    reponse: vrai
    explication: "Le **RPS** mesure le débit : le nombre de requêtes traitées chaque seconde."
    phrase: "Débit du service."
  - affirmation: "Un RPS élevé prouve une faible latence."
    reponse: faux
    explication: "Tester avec une seule route fausse le résultat."
    phrase: "Un débit élevé ne dit rien de la latence."
---

## Définition

Le **RPS** mesure le débit : le nombre de requêtes traitées chaque seconde.

## Analogie

Le nombre de clients à l'heure.

## En pratique

```bash
hey -z 30s -q 50 -c 10 http://localhost:8080/
```

## Pièges courants

- Un débit élevé ne dit rien de la latence.
- Tester avec une seule route fausse le résultat.

## À retenir

- Débit du service.
- À lire avec la latence.
