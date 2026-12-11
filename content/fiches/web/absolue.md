---
mot: ABSOLUE
titre: URL absolue
niveau: 1
voir_aussi: [RELATIVE, URL, PROTOCOLE]
docs:
  - titre: MDN – URL absolues et relatives
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL#url_absolues_et_url_relatives
defis:
  - affirmation: "Une URL absolue commence toujours par `/`."
    reponse: faux
    explication: "Elle commence par le protocole."
    phrase: "Une URL absolue commence par le protocole et le domaine."
  - affirmation: "Dans un e-mail, on met des URL absolues."
    reponse: vrai
    explication: "Il n'y a pas de page autour pour compléter."
    phrase: "Dans un e-mail, on met des URL absolues."
---

## Définition

Une **URL absolue** est **complète** : protocole, domaine et chemin, comme `https://exemple.fr/livres`. Elle se comprend seule, où qu'elle soit écrite.

## Analogie

Une adresse postale complète, avec ville et code postal.

## En pratique

```html
<a href="https://exemple.fr/livres">Catalogue</a>
```

## Pièges courants

- Écrire des URL absolues partout dans un site : changer de domaine casse tout.
- Confondre `/livres` (chemin) et une URL absolue.

## À retenir

- Une URL absolue commence par le protocole et le domaine.
- Dans un e-mail, on met des URL absolues.
