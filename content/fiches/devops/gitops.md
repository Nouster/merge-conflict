---
mot: GITOPS
titre: "GitOps"
niveau: 3
voir_aussi: [IMMUTABLE, SCAN, ANSIBLE]
docs:
  - titre: "opengitops.dev – GitOps"
    url: https://opengitops.dev/
defis:
  - affirmation: "En GitOps, Git décrit l'état voulu."
    reponse: vrai
    explication: "Le **GitOps** garde dans Git l'état voulu du système ; un agent l'applique."
    phrase: "Git fait foi."
  - affirmation: "Déposer un fichier dans Git suffit, sans agent."
    reponse: faux
    explication: "Les secrets en clair dans Git restent interdits."
    phrase: "Mettre des fichiers dans Git ne suffit pas : il faut un agent qui les applique."
---

## Définition

Le **GitOps** garde dans Git l'état voulu du système ; un agent l'applique.

## Analogie

Le plan officiel que le chantier suit seul.

## En pratique

```yaml
source:
  repoURL: https://github.com/acme/deploy
  path: prod
```

## Pièges courants

- Mettre des fichiers dans Git ne suffit pas : il faut un agent qui les applique.
- Les secrets en clair dans Git restent interdits.

## À retenir

- Git fait foi.
- Appliqué automatiquement.
