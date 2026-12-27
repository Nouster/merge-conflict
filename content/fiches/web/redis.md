---
mot: REDIS
titre: "REDIS : magasin clé-valeur en mémoire"
niveau: 3
voir_aussi: [PUBLISH, CHANNEL]
docs:
  - titre: "Redis – documentation officielle"
    url: https://redis.io/docs/
defis:
  - affirmation: "Redis garde ses données principalement en mémoire vive."
    reponse: vrai
    explication: "Le stockage en mémoire est sa nature ; la persistance sur disque reste optionnelle."
    phrase: "Redis est un magasin clé-valeur qui vit en mémoire."
  - affirmation: "Sans `EXPIRE`, une clé Redis disparaît seule après quelques minutes."
    reponse: faux
    explication: "Une clé sans expiration reste en mémoire jusqu'à suppression explicite."
    phrase: "Stocker sans expiration : sans `EXPIRE`, les clés s'accumulent jusqu'à saturer la mémoire."
---

## Définition

**Redis** est un magasin clé-valeur qui vit en mémoire, souvent utilisé comme cache, file ou canal de messages. Ses commandes s'exécutent une à une, sans être coupées par une autre.

## Analogie

Un post-it commun dans un open space : rapide à lire et à écrire, mais il faut penser à le ranger si l'on veut le garder.

## En pratique

```bash
redis-cli SET session:42 "alice"
redis-cli GET session:42
redis-cli PUBLISH news "bonjour"
```

## Pièges courants

- Croire que Redis garde tout sur disque comme une base classique : la mémoire est la référence, la persistance est optionnelle.
- Stocker sans expiration : sans `EXPIRE`, les clés s'accumulent jusqu'à saturer la mémoire.

## À retenir

- Redis est un magasin clé-valeur qui vit en mémoire.
- Une commande Redis est exécutée d'un bloc : aucune autre ne s'intercale.
