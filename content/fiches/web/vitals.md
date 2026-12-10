---
mot: VITALS
titre: Core Web Vitals
niveau: 3
voir_aussi: [LIGHTHOUSE, PERFORMANCE, CHARGEMENT]
docs:
  - titre: web.dev – Web Vitals
    url: https://web.dev/articles/vitals?hl=fr
defis:
  - affirmation: "Les Core Web Vitals ne mesurent que le temps de chargement."
    reponse: faux
    explication: "Aussi la réactivité et la stabilité."
    phrase: "Les Core Web Vitals mesurent chargement, réactivité et stabilité."
  - affirmation: "CLS mesure les décalages visuels pendant le chargement."
    reponse: vrai
    explication: "Le bouton qui bouge sous le doigt."
    phrase: "CLS mesure les décalages visuels pendant le chargement."
---

## Définition

Les **Core Web Vitals** sont trois mesures de Google : **LCP** (affichage du plus gros élément), **INP** (réactivité aux clics) et **CLS** (stabilité visuelle). Elles sont mesurées chez les vrais visiteurs et comptent dans le référencement.

## Analogie

Trois notes d'un restaurant : rapidité du service, attention du serveur, table qui ne bouge pas.

## En pratique

```html
<!-- Réserver la place de l'image évite un décalage (CLS) -->
<img src="banniere.webp" alt="Bannière" width="1200" height="400">
```

## Pièges courants

- Oublier `width` et `height` sur les images : la page saute pendant le chargement.
- Optimiser seulement le chargement en oubliant la réactivité.

## À retenir

- Les Core Web Vitals mesurent chargement, réactivité et stabilité.
- CLS mesure les décalages visuels pendant le chargement.
