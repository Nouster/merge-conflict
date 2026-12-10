---
mot: STACK
titre: Stack
niveau: 3
voir_aussi: [ROOT, PULUMI, STATE]
docs:
  - titre: Documentation de Pulumi – Stacks
    url: https://www.pulumi.com/docs/iac/concepts/stacks/
defis:
  - affirmation: "Une stack est un module réutilisable."
    reponse: faux
    explication: "C'est un ensemble déployé avec son état."
    phrase: "Tout mettre dans une seule stack : chaque changement touche toute l'infrastructure."
  - affirmation: "Découper en petites stacks réduit le rayon d'action d'une erreur."
    reponse: vrai
    explication: "Un apply touche moins de choses."
    phrase: "De petites stacks limitent les dégâts d'une erreur."
---

## Définition

Une **stack** est un **ensemble de ressources** déployées et détruites ensemble, avec **son propre état**. Chez Pulumi, chaque environnement d'un projet est une stack (`dev`, `prod`) ; chez Terraform, on parle aussi de stack pour un module racine.

## Analogie

Un conteneur de déménagement : tout ce qui est dedans part et arrive ensemble.

## En pratique

```bash
pulumi stack init prod
pulumi stack select prod
pulumi up
```

## Pièges courants

- Tout mettre dans une seule stack : chaque changement touche toute l'infrastructure.
- Découper si finement que les dépendances entre stacks deviennent un casse-tête.

## À retenir

- Une stack se déploie avec son propre état.
- De petites stacks limitent les dégâts d'une erreur.
