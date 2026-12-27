---
mot: CANVAS
titre: Canvas
niveau: 1
voir_aussi: [VIDEO, SCRIPT]
docs:
  - titre: MDN – Élément canvas
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas
defis:
  - affirmation: "Le canvas est une surface de pixels dessinée par JavaScript, sans objets conservés en mémoire."
    reponse: vrai
    explication: "Une fois tracée, une forme n'est plus un objet : seul le résultat en pixels reste."
    phrase: "Croire que chaque forme du canvas reste un objet modifiable : une fois tracée, il ne reste que des pixels."
  - affirmation: "Le canvas est un élément qui se met en forme avec des règles CSS de texte uniquement."
    reponse: faux
    explication: "Le canvas est une surface de dessin ; son contenu s'écrit en JavaScript."
    phrase: "Penser qu'on écrit le contenu du canvas en HTML : il se dessine en JavaScript."
---

## Définition

L'élément **canvas** offre une **surface de dessin** en pixels, pilotée par le **JavaScript**. Une fois une forme tracée, le navigateur ne la garde pas comme objet : il ne reste que les pixels.

## Analogie

Une toile de peintre : une fois le trait posé, la peinture fait partie de l'image, on ne peut plus déplacer le trait isolément.

## En pratique

```html
<canvas id="toile" width="200" height="100"></canvas>
<script>
  const ctx = document.getElementById("toile").getContext("2d");
  ctx.fillRect(10, 10, 50, 30);
</script>
```

## Pièges courants

- Croire que chaque forme du canvas reste un objet modifiable : une fois tracée, il ne reste que des pixels.
- Penser qu'on écrit le contenu du canvas en HTML : il se dessine en JavaScript.

## À retenir

- canvas = surface de dessin en pixels.
- Le dessin se fait en JavaScript, pas en HTML.
