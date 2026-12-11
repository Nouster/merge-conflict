---
mot: AGENT
titre: Agent GitOps
niveau: 3
voir_aussi: [GITOPS, ARGOCD, OIDC]
docs:
  - titre: OpenGitOps – Les principes
    url: https://opengitops.dev/
defis:
  - affirmation: "En mode pull, la CI a besoin des identifiants du cluster."
    reponse: faux
    explication: "L'agent tire, la CI n'y touche pas."
    phrase: "Donner quand même des droits d'écriture sur le cluster à la CI."
  - affirmation: "Un agent dans le cluster évite de sortir des identifiants de production."
    reponse: vrai
    explication: "Ils restent sur place."
    phrase: "La CI n'a plus d'accès à la production."
---

## Définition

En GitOps **pull**, un **agent** tourne dans l'environnement cible et va **chercher** les changements dans Git, au lieu que la CI les pousse. La CI n'a alors **aucun accès** à la production : les identifiants restent dans le cluster.

## Analogie

Un abonné qui va chercher son journal au kiosque, au lieu de donner sa clé au livreur.

## En pratique

```bash
# Installer l'agent Flux dans le cluster, relié au dépôt
flux bootstrap github --owner=exemple --repository=deploiements --path=clusters/prod
```

## Pièges courants

- Donner quand même des droits d'écriture sur le cluster à la CI.
- Oublier de surveiller l'agent : s'il tombe, plus rien ne se déploie.

## À retenir

- L'agent tire les changements depuis Git.
- La CI n'a plus d'accès à la production.
