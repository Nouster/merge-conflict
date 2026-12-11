---
mot: RELATIVE
titre: URL relative
niveau: 1
voir_aussi: [ABSOLUE, URL, LIEN]
docs:
  - titre: MDN – URL absolues et relatives
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL#url_absolues_et_url_relatives
defis:
  - affirmation: "Une URL relative mène au même endroit depuis toutes les pages."
    reponse: faux
    explication: "Elle dépend de la page où elle est écrite."
    phrase: "Une URL relative dépend de la page où elle est écrite."
  - affirmation: "`../` remonte d'un dossier dans une URL relative."
    reponse: vrai
    explication: "Comme dans un terminal."
    phrase: "`../` remonte d'un dossier."
---

## Définition

Une **URL relative** est **incomplète** : le navigateur la complète à partir de la page courante. `images/logo.png`, `/livres` ou `../index.html` en sont.

## Analogie

« La porte à côté » : ça dépend d'où l'on se trouve.

## En pratique

```javascript
console.log(new URL("../images/logo.png", "https://exemple.fr/blog/article.html").href);
// https://exemple.fr/images/logo.png
```

## Pièges courants

- Copier une page dans un autre dossier : ses liens relatifs ne mènent plus au même endroit.
- Confondre `images/x.png` (depuis le dossier courant) et `/images/x.png` (depuis la racine).

## À retenir

- Une URL relative dépend de la page où elle est écrite.
- `../` remonte d'un dossier.
