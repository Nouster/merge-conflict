---
mot: CSP
titre: "Content-Security-Policy (CSP)"
niveau: 2
voir_aussi: [HSTS, COOKIE]
docs:
  - titre: "MDN – Glossaire : CSP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/CSP
defis:
  - affirmation: "`default-src` sert de repli pour les types de ressources non précisés."
    reponse: vrai
    explication: "Une directive précise l'emporte, sinon default-src s'applique."
    phrase: "`default-src` sert de repli pour les types de ressources non précisés."
  - affirmation: "Ajouter `'unsafe-inline'` renforce la protection contre les scripts injectés."
    reponse: faux
    explication: "Il autorise les scripts inline, donc affaiblit la politique."
    phrase: "Ajouter `'unsafe-inline'` pour faire taire les erreurs : la protection contre les scripts injectés disparaît."
---

## Définition

Une **CSP** est un en-tête qui liste, par type de ressource, les origines autorisées à fournir scripts, styles, images ou frames. Le navigateur bloque tout ce qui n'est pas listé.

## Analogie

La liste des fournisseurs agréés d'un restaurant : un livreur absent de la liste ne franchit pas la porte des cuisines.

## En pratique

```http
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.exemple.fr
```

## Pièges courants

- Ajouter `'unsafe-inline'` pour faire taire les erreurs : la protection contre les scripts injectés disparaît.
- Une politique trop stricte bloque les scripts inline sans `nonce` : testez d'abord en mode `Report-Only`.

## À retenir

- La CSP liste les origines autorisées, par type de ressource.
- `default-src` sert de repli pour les types de ressources non précisés.
