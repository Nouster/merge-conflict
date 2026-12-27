---
mot: "SAST"
titre: "Analyse statique"
niveau: 3
voir_aussi: [DAST, CODEQL]
docs:
  - titre: "Documentation GitLab – Analyse statique"
    url: https://docs.gitlab.com/user/application_security/sast/
defis:
  - affirmation: "Le SAST teste l'application en marche."
    reponse: faux
    explication: "C'est le DAST."
    phrase: "Traiter tous les signalements comme certains."
  - affirmation: "Il s'intègre au pipeline."
    reponse: vrai
    explication: "Le code n'est pas exécuté."
    phrase: "Le code n'est pas exécuté."
---

## Définition

Le **SAST** **analyse le code source** à la recherche de failles sans l'exécuter.

## Analogie

Relire les plans avant de construire.

## En pratique

```bash
cat .gitlab-ci.yml
```

## Pièges courants

- Traiter tous les signalements comme certains.
- Exclure tant de dossiers que plus rien n'est vu.

## À retenir

- Le code n'est pas exécuté.
- Les faux positifs existent.
