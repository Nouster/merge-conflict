---
mot: MOVED
titre: Déplacé (301)
niveau: 1
voir_aussi: [LOCATION, GONE]
docs:
  - titre: MDN – 301 Moved Permanently
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/301
defis:
  - affirmation: "Un 301 indique un changement d'adresse définitif."
    reponse: vrai
    explication: "La nouvelle adresse est donnée dans l'en-tête Location."
    phrase: "301 = adresse changée pour de bon."
  - affirmation: "Un 301 signifie que la ressource n'existe plus du tout."
    reponse: faux
    explication: "Il indique que la ressource a une nouvelle adresse, précisée dans Location."
    phrase: "Oublier Location : le navigateur ne sait pas où aller."
---

## Définition

Le statut **301 Moved Permanently** indique qu'une ressource a changé d'adresse **définitivement**. La nouvelle adresse figure dans l'en-tête Location, que les navigateurs et les moteurs retiennent.

## Analogie

Le panneau « Déménagé » sur la porte d'une boutique : on suit l'adresse indiquée.

## En pratique

```http
HTTP/1.1 301 Moved Permanently
Location: https://exemple.fr/nouvelle-page
```

## Pièges courants

- Utiliser 302 pour un déménagement définitif : le client s'attend à un retour à l'ancienne adresse.
- Oublier Location : le navigateur ne sait pas où aller.

## À retenir

- 301 = adresse changée pour de bon.
- L'en-tête Location donne la nouvelle adresse.
