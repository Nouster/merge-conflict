---
mot: ALT
titre: Alt
niveau: 1
voir_aussi: [INPUT, ICON]
docs:
  - titre: MDN – Élément img
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
defis:
  - affirmation: "Une image purement décorative peut avoir un alt vide pour être ignorée des lecteurs d'écran."
    reponse: vrai
    explication: "Un alt vide signale que l'image n'apporte aucune information au contenu."
    phrase: "Mettre une description à une image décorative : le lecteur d'écran la lit pour rien."
  - affirmation: "L'attribut alt est là pour rendre l'image plus grande à l'écran."
    reponse: faux
    explication: "La taille se règle en CSS ou avec width et height ; alt décrit l'image."
    phrase: "Confondre alt et taille : alt décrit l'image, la taille se règle avec width, height ou CSS."
---

## Définition

L'attribut **alt** d'une balise img fournit un **texte de remplacement** : il est lu par les lecteurs d'écran et affiché si l'image ne charge pas. Une image décorative doit avoir un alt **vide**.

## Analogie

La légende d'une photo dans un journal : elle dit ce qu'on voit à ceux qui ne peuvent pas la regarder.

## En pratique

```html
<img src="chat.jpg" alt="Un chat roux sur un canapé">
<img src="filet.png" alt="">
```

## Pièges courants

- Mettre une description à une image décorative : le lecteur d'écran la lit pour rien.
- Confondre alt et taille : alt décrit l'image, la taille se règle avec width, height ou CSS.

## À retenir

- alt = texte qui remplace l'image.
- alt vide = image purement décorative.
