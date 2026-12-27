---
mot: PRAGMA
titre: "En-tête Pragma"
niveau: 2
voir_aussi: [NOSTORE, PRIVATE]
docs:
  - titre: "MDN – En-tête Pragma"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Pragma
defis:
  - affirmation: "Pour une règle de cache moderne, écrivez `Cache-Control`, pas `Pragma`."
    reponse: vrai
    explication: "Cache-Control est la seule syntaxe normalisée pour le cache."
    phrase: "Pour une règle de cache moderne, écrivez `Cache-Control`, pas `Pragma`."
  - affirmation: "`Pragma: no-cache` est la seule façon de contrôler le cache aujourd'hui."
    reponse: faux
    explication: "Cache-Control est la syntaxe moderne ; Pragma est un vestige."
    phrase: "Un `Pragma` dans une réponse n'a pas de sens normalisé : utilisez `Cache-Control` seul."
---

## Définition

**`Pragma`** est un en-tête hérité de HTTP/1.0, qui ne porte que `no-cache` comme valeur utile. Il est ignoré dès que `Cache-Control` est présent dans la requête.

## Analogie

Un post-it d'une ancienne consigne : elle a été remplacée par une note officielle, mais elle traîne encore sur le bureau.

## En pratique

```http
GET /api/stats HTTP/1.1
Host: exemple.fr
Pragma: no-cache
Cache-Control: no-cache
```

## Pièges courants

- Pragma est ignoré quand `Cache-Control` est présent dans la requête.
- Un `Pragma` dans une réponse n'a pas de sens normalisé : utilisez `Cache-Control` seul.

## À retenir

- `Pragma` est un en-tête HTTP/1.0 ancien, gardé pour compatibilité.
- Pour une règle de cache moderne, écrivez `Cache-Control`, pas `Pragma`.
