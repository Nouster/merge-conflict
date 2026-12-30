---
mot: TTL
titre: "TTL (time to live)"
niveau: 3
voir_aussi: ["MEMORY", "STALE"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Une clé Redis avec TTL disparaît après sa durée de vie."
    reponse: vrai
    explication: "Elle expire sans suppression manuelle."
    phrase: "Expiration automatique"
  - affirmation: "Le TTL ne supprime jamais une entrée."
    reponse: faux
    explication: "Il provoque l'expiration automatique."
    phrase: "Expiration automatique"
---

## Définition

Durée de vie d'une entrée, au terme de laquelle elle **expire automatiquement**.

## Analogie

Comme la date limite d'un yaourt : après, on ne le consomme plus.

## En pratique

```text
SET session:42 "actif" EX 60   # expire après 60 secondes
```

## Pièges courants

- Croire que tout le cache est vidé : chaque clé expire à son tour.
- Donner le même TTL à toutes les clés : elles expirent ensemble et la base encaisse tout.

## À retenir

- Expiration automatique
- Durée en secondes
