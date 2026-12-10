---
mot: MAXAGE
titre: Cache-Control max-age
niveau: 3
voir_aussi: [CACHE, ETAG, NOCACHE]
docs:
  - titre: MDN – Cache-Control
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "`max-age` se compte en minutes."
    reponse: faux
    explication: "En secondes."
    phrase: "`max-age` se compte en secondes."
  - affirmation: "Pour un fichier qui change, on change son nom."
    reponse: vrai
    explication: "`app.3f9a.js` : le cache long reste sûr."
    phrase: "Pour un fichier mis en cache longtemps, on change son nom à chaque version."
---

## Définition

**max-age** dit combien de **secondes** une réponse reste fraîche dans un cache : `max-age=31536000` vaut un an. Pendant ce temps, le navigateur ne redemande rien. Pour les fichiers qui changent, on met une empreinte dans le nom.

## Analogie

La date limite sur un yaourt : avant, on le mange sans se poser de question.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/javascript
Cache-Control: public, max-age=31536000, immutable
```

## Pièges courants

- Mettre un an de cache sur `index.html` : les visiteurs ne voient plus les mises à jour.
- Compter `max-age` en minutes.

## À retenir

- `max-age` se compte en secondes.
- Pour un fichier mis en cache longtemps, on change son nom à chaque version.
