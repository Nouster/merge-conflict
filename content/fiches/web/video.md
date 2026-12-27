---
mot: VIDEO
titre: Vidéo
niveau: 1
voir_aussi: [CANVAS, SCRIPT]
docs:
  - titre: MDN – Élément video
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video
defis:
  - affirmation: "La balise video permet de lire un fichier vidéo sans plugin externe."
    reponse: vrai
    explication: "Le navigateur lit directement le fichier, avec ses contrôles si l'attribut controls est présent."
    phrase: "Croire qu'il faut un plugin pour lire une vidéo : la balise video suffit dans les navigateurs modernes."
  - affirmation: "Le texte placé entre les balises video est affiché à la place de la vidéo dans tous les navigateurs."
    reponse: faux
    explication: "Ce texte ne sert que de repli pour les navigateurs qui ne lisent pas video."
    phrase: "Penser que le texte entre les balises remplace la vidéo partout : il ne sert que de repli."
---

## Définition

L'élément **video** intègre un fichier vidéo directement dans la page, lisible par le navigateur **sans extension**. Avec l'attribut controls, le lecteur affiche ses boutons de lecture et de volume.

## Analogie

Un écran intégré au mur : le film est déjà là, il suffit d'appuyer sur lecture.

## En pratique

```html
<video src="cours.mp4" controls width="480">
  Votre navigateur ne lit pas cette vidéo.
</video>
```

## Pièges courants

- Croire qu'il faut un plugin pour lire une vidéo : la balise video suffit dans les navigateurs modernes.
- Penser que le texte entre les balises remplace la vidéo partout : il ne sert que de repli.

## À retenir

- video = fichier vidéo lu par le navigateur.
- Sans controls, aucun bouton n'est affiché.
