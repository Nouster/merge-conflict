---
mot: HEIGHT
titre: Hauteur
niveau: 1
voir_aussi: [INLINE, GRID]
docs:
  - titre: MDN – Dimensionnement en CSS
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Sizing
defis:
  - affirmation: "Une hauteur en pourcentage ne fonctionne que si le parent a une hauteur explicite."
    reponse: vrai
    explication: "Le pourcentage se calcule par rapport à la hauteur du conteneur."
    phrase: "Croire qu'un pourcentage de hauteur marche toujours : le parent doit avoir une hauteur explicite."
  - affirmation: "La propriété height fixe toujours la hauteur finale, même si le contenu est plus grand."
    reponse: faux
    explication: "Si le contenu dépasse, il déborde sauf si overflow est réglé."
    phrase: "Penser que height bloque la taille : un contenu plus grand déborde, sauf réglage d'overflow."
---

## Définition

La propriété **height** fixe la **hauteur** d'une boîte, en px, en pourcentage ou en unités relatives. Un pourcentage se calcule par rapport à la hauteur du **parent**, qui doit donc être explicite.

## Analogie

Une boîte à chaussures : sa hauteur est fixée, et ce qui est trop haut dépasse par-dessus le couvercle.

## En pratique

```text
.carte { height: 200px; }
# Hauteur fixe : le contenu qui dépasse déborde
```

## Pièges courants

- Croire qu'un pourcentage de hauteur marche toujours : le parent doit avoir une hauteur explicite.
- Penser que height bloque la taille : un contenu plus grand déborde, sauf réglage d'overflow.

## À retenir

- height = hauteur de la boîte.
- Un pourcentage dépend de la hauteur du parent.
