---
mot: LAZY
titre: "Chargement différé"
niveau: 3
voir_aussi: [BUFFER, MEMORY]
docs:
  - titre: "MDN – Glossaire lazy load"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Lazy_load
defis:
  - affirmation: "Une image avec loading lazy ne se télécharge qu'à l'approche de l'écran."
    reponse: vrai
    explication: "Le navigateur attend que l'image soit proche de la zone visible."
    phrase: "Croire que lazy charge l'image en tâche de fond : elle n'est chargée qu'à l'approche de l'écran."
  - affirmation: "Fixer width et height n'a aucun effet sur le chargement."
    reponse: faux
    explication: "Ces dimensions réservent l'espace et évitent les sauts de mise en page."
    phrase: "Oublier de fixer width et height : la page saute quand l'image arrive."
---

## Définition

Le **chargement différé** (lazy loading) reporte une ressource jusqu'au moment où elle est vraiment nécessaire, par exemple une image qui approche de l'écran. Il économise bande passante et mémoire.

## Analogie

Un buffet où l'on ne sert son assiette qu'au moment de manger, plutôt que de tout poser à l'avance.

## En pratique

```html
<img src="photo.jpg" alt="Cascade" loading="lazy" width="800" height="600">
<p>Suite de l'article.</p>
```

## Pièges courants

- Croire que lazy charge l'image en tâche de fond : elle n'est chargée qu'à l'approche de l'écran.
- Oublier de fixer width et height : la page saute quand l'image arrive.

## À retenir

- Une ressource différée n'est chargée qu'à son moment utile.
- Sans dimensions réservées, le chargement crée des sauts de mise en page.
