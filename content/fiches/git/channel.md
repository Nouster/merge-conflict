---
mot: "CHANNEL"
titre: "Canal de diffusion"
niveau: 2
voir_aussi: [CANARY, PRERELEASE]
docs:
  - titre: "Documentation référence – Canal de diffusion"
    url: https://semver.org/
defis:
  - affirmation: "Tous les utilisateurs reçoivent chaque version d'essai."
    reponse: faux
    explication: "Seuls ceux du canal concerné."
    phrase: "Envoyer une version d'essai sur le canal stable."
  - affirmation: "Un canal beta reçoit les nouveautés en avance."
    reponse: vrai
    explication: "Chaque canal vise un public."
    phrase: "Chaque canal vise un public."
---

## Définition

Un **canal** est une **voie de diffusion** des versions, comme stable ou beta.

## Analogie

Les différentes files d'un même magasin.

## En pratique

```bash
gh release create v2.0.0-beta.1 --prerelease
```

## Pièges courants

- Envoyer une version d'essai sur le canal stable.
- Multiplier les canaux sans les maintenir.

## À retenir

- Chaque canal vise un public.
- Une version mûrit d'un canal à l'autre.
