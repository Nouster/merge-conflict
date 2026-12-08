---
mot: HSTS
titre: HSTS
niveau: 3
voir_aussi: [SRI, OPENREDIRECT]
docs:
  - titre: MDN – Strict-Transport-Security
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
defis:
  - affirmation: "HSTS protège aussi la toute première visite d'un site."
    reponse: faux
    explication: "Sauf si le site est dans la liste preload des navigateurs."
    phrase: "Croire qu'il protège la toute première visite : seulement si le site est dans la liste preload des navigateurs."
  - affirmation: "Avec HSTS, le navigateur passe en HTTPS sans même essayer HTTP."
    reponse: vrai
    explication: "Il réécrit l'adresse avant d'envoyer la requête."
    phrase: "Le navigateur passe tout seul en HTTPS."
---

## Définition

**HSTS** (HTTP Strict Transport Security) est un en-tête qui ordonne au navigateur de n'utiliser **que HTTPS** sur ce site, pendant une durée donnée. Il empêche un attaquant de forcer une connexion en HTTP simple sur un Wi-Fi piégé.

## Analogie

Une consigne écrite sur le carnet de ta banque : « ne jamais m'appeler sur une ligne non sécurisée », que tu appliques ensuite sans réfléchir.

## En pratique

```http
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

## Pièges courants

- Croire qu'il protège la toute première visite : seulement si le site est dans la liste preload des navigateurs.
- Ajouter `includeSubDomains` sans vérifier que tous les sous-domaines ont HTTPS : certains deviennent inaccessibles.

## À retenir

- Le navigateur passe tout seul en HTTPS.
- Une durée (max-age), un an en général.
- preload pour protéger aussi la première visite.
