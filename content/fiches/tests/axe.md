---
mot: AXE
titre: AXE
niveau: 1
voir_aussi: []
docs:
- titre: playwright.dev
  url: https://playwright.dev/docs/accessibility-testing
defis:
- affirmation: Contrôle automatique.
  reponse: vrai
  explication: axe est un moteur qui détecte des défauts d'accessibilité dans une page testée..
  phrase: Contrôle automatique.
- affirmation: 'Bonne idée : croire une page accessible parce qu''il ne signale rien.'
  reponse: faux
  explication: Tester aussi au clavier.
  phrase: 'Croire une page accessible parce qu''il ne signale rien : tester aussi au clavier.'
---

## Définition

**axe** est un moteur qui détecte des défauts d'accessibilité dans une page testée.

## Analogie

Un correcteur orthographique pour l'accessibilité.

## En pratique

```javascript
const r = await new AxeBuilder({ page }).analyze(); // violations
```

## Pièges courants

- Croire une page accessible parce qu'il ne signale rien : tester aussi au clavier.
- Analyser avant le rendu : attendre que la page soit affichée.

## À retenir

- Contrôle automatique.
- Ne remplace pas un test humain.
