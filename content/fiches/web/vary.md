---
mot: VARY
titre: En-tête Vary
niveau: 2
voir_aussi: [CACHE, NEGOCIATION, CDN]
docs:
  - titre: MDN – Vary
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Vary
defis:
  - affirmation: "`Vary` sert à varier le contenu au hasard."
    reponse: faux
    explication: "Il dit au cache quels en-têtes changent la réponse."
    phrase: "`Vary` dit au cache quels en-têtes changent la réponse."
  - affirmation: "Sans `Vary: Accept-Language`, un cache peut servir la mauvaise langue."
    reponse: vrai
    explication: "Il croit que la réponse est unique."
    phrase: "Sans lui, un cache peut servir la mauvaise langue ou le mauvais format."
---

## Définition

**Vary** dit aux **caches** quels en-têtes de la requête changent la réponse. Avec `Vary: Accept-Language`, un cache garde une copie par langue. Sans lui, il servirait à tout le monde la première version reçue.

## Analogie

Une boulangerie qui range les commandes par prénom, pas juste « une baguette ».

## En pratique

```http
HTTP/1.1 200 OK
Content-Language: fr
Vary: Accept-Language
Cache-Control: max-age=3600
```

## Pièges courants

- Négocier la langue ou la compression sans envoyer `Vary`.
- Mettre `Vary: User-Agent` : une copie par navigateur, et le cache ne sert plus à rien.

## À retenir

- `Vary` dit au cache quels en-têtes changent la réponse.
- Sans lui, un cache peut servir la mauvaise langue ou le mauvais format.
