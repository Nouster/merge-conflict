---
mot: AUTOMERGE
titre: Fusion automatique
niveau: 3
voir_aussi: [VALIDEUR, TILDE, LINTER]
docs:
  - titre: Documentation de Renovate – Automerge
    url: https://docs.renovatebot.com/key-concepts/automerge/
defis:
  - affirmation: "La fusion automatique convient à tous les changements d'infrastructure."
    reponse: faux
    explication: "Seulement à faible risque."
    phrase: "L'activer pour des versions majeures : un changement cassant passe sans relecture."
  - affirmation: "Renovate peut fusionner seul une mise à jour mineure si tous les contrôles passent."
    reponse: vrai
    explication: "Sans humain."
    phrase: "On la réserve aux changements à faible risque."
---

## Définition

La **fusion automatique** fusionne une pull request **dès que les contrôles sont verts**, sans attendre un humain. On la réserve aux changements à **faible risque**, comme une mise à jour mineure de provider proposée par Renovate.

## Analogie

La caisse automatique : parfaite pour trois articles, pas pour un déménagement.

## En pratique

```json
{
  "packageRules": [
    {
      "matchManagers": ["terraform"],
      "matchUpdateTypes": ["minor", "patch"],
      "automerge": true
    }
  ]
}
```

## Pièges courants

- L'activer pour des versions majeures : un changement cassant passe sans relecture.
- L'activer sans tests solides : « vert » ne veut plus rien dire.

## À retenir

- La fusion automatique attend seulement les contrôles verts.
- On la réserve aux changements à faible risque.
