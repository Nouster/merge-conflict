---
mot: "DAST"
titre: "Test dynamique"
niveau: 3
voir_aussi: [SAST, DIND]
docs:
  - titre: "Documentation GitLab – Test dynamique"
    url: https://docs.gitlab.com/user/application_security/dast/
defis:
  - affirmation: "Le DAST lit le code source."
    reponse: faux
    explication: "C'est le SAST."
    phrase: "Le lancer contre la production sans accord."
  - affirmation: "Les deux se complètent."
    reponse: vrai
    explication: "Il teste de l'extérieur."
    phrase: "Il teste de l'extérieur."
---

## Définition

Le **DAST** **attaque l'application en marche** pour y trouver des failles.

## Analogie

Essayer les portes d'un bâtiment occupé.

## En pratique

```bash
cat .gitlab-ci.yml
```

## Pièges courants

- Le lancer contre la production sans accord.
- Le croire suffisant seul.

## À retenir

- Il teste de l'extérieur.
- Il exige une cible déployée.
