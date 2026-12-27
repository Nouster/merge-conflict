---
mot: CANCEL
titre: "Annulation de run"
niveau: 1
voir_aussi: [ERROR, LINT, PUSH]
docs:
  - titre: "GitHub Docs – Annulation de run"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency
defis:
  - affirmation: "Annuler un run périmé évite de gaspiller des minutes."
    reponse: vrai
    explication: "On évite ainsi de payer un résultat devenu inutile."
    phrase: "Arrête un run en cours."
  - affirmation: "Annuler un déploiement en cours est toujours sans risque."
    reponse: faux
    explication: "Un run annulé n'a ni réussi ni échoué."
    phrase: "Annuler un déploiement en cours peut laisser un état à moitié appliqué."
---

## Définition

**Annuler** un run arrête ses jobs en cours. On évite ainsi de payer un résultat devenu inutile.

## Analogie

Décommander un taxi quand le trajet n'a plus lieu.

## En pratique

```yaml
concurrency:
  group: ${{ github.ref }}
  cancel-in-progress: true   # ancien run arrêté
```

## Pièges courants

- Annuler un déploiement en cours peut laisser un état à moitié appliqué.
- Un run annulé n'a ni réussi ni échoué.

## À retenir

- Arrête un run en cours.
- Prudence sur les déploiements.
