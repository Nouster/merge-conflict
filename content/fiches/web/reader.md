---
mot: READER
titre: Lecteur d'écran
niveau: 2
voir_aussi: [FORMAT, REDOC]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Screen_reader
defis:
  - reponse: vrai
    affirmation: "Un lecteur d'écran lit le contenu via l'arbre d'accessibilité."
    explication: "Il annonce ce que la page décrit."
    phrase: "Un lecteur d'écran lit le contenu via l'arbre d'accessibilité."
  - reponse: faux
    affirmation: "Un lecteur d'écran lit directement les pixels affichés à l'écran."
    explication: "Il passe par l'arbre d'accessibilité."
    phrase: "Une image sans texte alternatif est muette pour le lecteur d'écran."
---

## Définition

Un **lecteur d'écran** est un logiciel d'assistance qui lit à voix haute le contenu d'une page et ses éléments interactifs. Il s'appuie sur l'arbre d'accessibilité, et non sur le rendu visuel.

## Analogie

C'est un narrateur qui décrit la scène à quelqu'un qui ne la voit pas.

## En pratique

```text
<button>Envoyer</button>
Le lecteur annonce : « Envoyer, bouton ».
```

## Pièges courants

- Une image sans texte alternatif est muette pour le lecteur d'écran.
- Un bouton en div sans rôle n'est pas annoncé comme bouton.

## À retenir

- Un lecteur d'écran lit le contenu via l'arbre d'accessibilité.
- Un texte alternatif rend une image compréhensible à la lecture.
