---
mot: LOCAL
titre: "Local"
niveau: 1
voir_aussi: [URL, FTP, PAGES]
docs:
  - titre: "MDN – Local"
    url: https://developer.mozilla.org/en-US/docs/Glossary/localhost
defis:
  - affirmation: "`localhost` désigne sa propre machine."
    reponse: vrai
    explication: "On y teste vite et sans risque."
    phrase: "Sa propre machine."
  - affirmation: "Ce qui marche en local marche forcément en production."
    reponse: faux
    explication: "Des versions d'outils différentes causent des surprises."
    phrase: "Marcher en local ne garantit pas de marcher en production."
---

## Définition

**Local** désigne ce qui se passe sur sa machine, avant le partage. On y teste vite et sans risque.

## Analogie

La répétition chez soi avant la scène.

## En pratique

```bash
curl http://localhost:3000   # la machine elle-même
```

## Pièges courants

- Marcher en local ne garantit pas de marcher en production.
- Des versions d'outils différentes causent des surprises.

## À retenir

- Sa propre machine.
- `localhost` la désigne.
