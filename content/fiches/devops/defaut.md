---
mot: DEFAUT
titre: Valeur par défaut
niveau: 2
voir_aussi: [PARAMETRAGE, PROPRIETES, VARIABLE]
docs:
  - titre: Spring Boot – Externalized Configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Un mot de passe peut avoir une valeur par défaut pour faciliter le démarrage."
    reponse: faux
    explication: "Mieux vaut refuser de démarrer."
    phrase: "Un secret n'a pas de valeur par défaut : mieux vaut refuser de démarrer."
  - affirmation: "`${PORT:8080}` vaut 8080 si la variable PORT n'existe pas."
    reponse: vrai
    explication: "C'est la valeur de repli."
    phrase: "`${PORT:8080}` vaut 8080 si la variable PORT n'existe pas."
---

## Définition

Une **valeur par défaut** est la valeur utilisée **quand rien n'est fourni**. Elle rend une appli simple à lancer en local. Les secrets n'en ont pas : leur absence doit arrêter le démarrage.

## Analogie

Le réglage d'usine d'un appareil : il marche dès le déballage, on l'ajuste ensuite.

## En pratique

```bash
PORT="${PORT:-8080}"           # 8080 si PORT est vide
: "${DB_PASSWORD:?manquant}"    # arrête le script si absent
echo "Écoute sur $PORT"
```

## Pièges courants

- Une valeur par défaut qui pointe vers la base de prod.
- Donner une valeur par défaut à un secret.

## À retenir

- `${PORT:8080}` vaut 8080 si la variable PORT n'existe pas.
- Un secret n'a pas de valeur par défaut : mieux vaut refuser de démarrer.
