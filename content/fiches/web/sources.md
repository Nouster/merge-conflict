---
mot: "SOURCES"
titre: "Sources CSP"
niveau: 3
voir_aussi: [SPA, SRCSET]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/source
defis:
  - reponse: vrai
    affirmation: "Si `img-src` est absent, les images suivent `default-src`."
    explication: "Une directive absente retombe sur `default-src`."
    phrase: "Une directive absente retombe sur `default-src`."
  - reponse: faux
    affirmation: "`default-src 'self'` autorise les scripts venant de n'importe quel domaine."
    explication: "Avec `'self'`, seule l'origine du site est autorisée."
    phrase: "Avec `'self'`, seule l'origine du site est autorisée."
---

## Définition

Une **source** CSP est une origine autorisée à fournir un type de ressource, comme des scripts ou des images. Elle se déclare dans une directive comme `script-src` ou `img-src`.

## Analogie

C'est la liste des fournisseurs agréés : tout ce qui vient d'ailleurs est refusé à la porte.

## En pratique

```text
Content-Security-Policy: default-src 'self';
  img-src 'self' https://cdn.example.com
```

## Pièges courants

- `'self'` désigne l'origine du site, pas ses sous-domaines.
- Une source trop large comme `https:` ouvre la porte à presque tous les domaines HTTPS.

## À retenir

- Une directive absente retombe sur `default-src`.
- Avec `'self'`, seule l'origine du site est autorisée.
