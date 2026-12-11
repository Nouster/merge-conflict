---
mot: LIGHTHOUSE
titre: Lighthouse
niveau: 3
voir_aussi: [VITALS, DEVTOOLS, PERFORMANCE]
docs:
  - titre: Chrome – Lighthouse
    url: https://developer.chrome.com/docs/lighthouse/overview?hl=fr
defis:
  - affirmation: "Un score Lighthouse est identique à chaque lancement."
    reponse: faux
    explication: "Il varie selon la machine et le réseau."
    phrase: "Le score Lighthouse varie d'un lancement à l'autre."
  - affirmation: "Lighthouse note aussi l'accessibilité et le référencement."
    reponse: vrai
    explication: "Pas seulement la vitesse."
    phrase: "Il note aussi l'accessibilité, les bonnes pratiques et le référencement."
---

## Définition

**Lighthouse** est l'outil de Google, intégré aux DevTools de Chrome, qui **audite** une page et la note sur 100 en performance, accessibilité, bonnes pratiques et référencement. Il simule un mobile moyen et donne des pistes concrètes. Le score **varie** d'un lancement à l'autre.

## Analogie

Un contrôle technique automatique : une note, et la liste des points à reprendre.

## En pratique

```bash
npx lighthouse https://exemple.fr --only-categories=performance --output=json
```

## Pièges courants

- Chasser le 100/100 au lieu de corriger ce qui gêne les vrais visiteurs.
- Comparer deux scores mesurés sur des machines différentes.

## À retenir

- Le score Lighthouse varie d'un lancement à l'autre.
- Il note aussi l'accessibilité, les bonnes pratiques et le référencement.
