---
mot: URL
titre: "URL"
niveau: 1
voir_aussi: [REMOTE, STOP, DOMAIN]
docs:
  - titre: "MDN – URL"
    url: https://developer.mozilla.org/en-US/docs/Web/URI
defis:
  - affirmation: "Une URL peut apparaître dans les journaux."
    reponse: vrai
    explication: "Elle peut porter des paramètres."
    phrase: "Adresse complète."
  - affirmation: "On peut glisser un mot de passe dans une URL sans risque."
    reponse: faux
    explication: "Oublier le protocole change l'interprétation."
    phrase: "Une URL n'est pas secrète : elle apparaît dans les logs."
---

## Définition

Une **URL** donne l'adresse d'une ressource : protocole, hôte, chemin. Elle peut porter des paramètres.

## Analogie

L'adresse postale complète.

## En pratique

```text
https://api.example.com:443/v1/orders?page=2
```

## Pièges courants

- Une URL n'est pas secrète : elle apparaît dans les logs.
- Oublier le protocole change l'interprétation.

## À retenir

- Adresse complète.
- Jamais de secret dedans.
