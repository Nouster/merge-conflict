---
mot: DAST
titre: "DAST (analyse dynamique)"
niveau: 3
voir_aussi: [SAST, SCA, PENTEST, SCAN]
docs:
  - titre: "ZAP – documentation"
    url: https://www.zaproxy.org/docs/
defis:
  - affirmation: "Le DAST lit le code source sans lancer l'application."
    reponse: faux
    explication: "C'est le SAST qui lit le code."
    phrase: "Le DAST teste l'application en marche."
  - affirmation: "Le DAST envoie des requêtes d'attaque à l'application."
    reponse: vrai
    explication: "Il observe les réponses, comme un attaquant."
    phrase: "Le DAST attaque l'application de l'extérieur."
---

## Définition

Le **DAST** (*Dynamic Application Security Testing*) teste **l'application en cours d'exécution**, de l'extérieur, en lui envoyant des requêtes malveillantes. Il trouve des problèmes de comportement et de configuration.

## Analogie

Un testeur qui secoue toutes les portes d'un bâtiment sans avoir vu les plans.

## En pratique

```bash
# scan passif d'un environnement de test, jamais d'un site tiers
docker run --rm -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://staging.exemple.fr
```

## Pièges courants

- Scanner la production ou un site sans autorisation.
- Croire qu'un scan propre prouve l'absence de failles.

## À retenir

- Le DAST teste l'application en marche.
- Le DAST attaque l'application de l'extérieur.
- DAST = test dynamique, de l'extérieur.
