---
mot: MANUAL
titre: "Job manuel"
niveau: 1
voir_aussi: [SUCCESS, AUTOMATION, CODE]
docs:
  - titre: "GitLab Docs – Job manuel"
    url: https://docs.gitlab.com/ci/jobs/job_control/
defis:
  - affirmation: "`when: manual` attend qu'une personne lance le job."
    reponse: vrai
    explication: "On s'en sert pour les actions sensibles."
    phrase: "Lancé par un humain."
  - affirmation: "Un bouton manuel remplace les tests automatiques."
    reponse: faux
    explication: "Trop d'étapes manuelles ralentissent les livraisons."
    phrase: "Un bouton ne remplace pas les tests : il choisit le moment, pas la qualité."
---

## Définition

Un job **manuel** attend qu'une personne le lance. On s'en sert pour les actions sensibles.

## Analogie

La clé qu'il faut tourner avant le tir.

## En pratique

```yaml
deploy:
  when: manual    # bouton dans GitLab
  script: ./deploy.sh
```

## Pièges courants

- Un bouton ne remplace pas les tests : il choisit le moment, pas la qualité.
- Trop d'étapes manuelles ralentissent les livraisons.

## À retenir

- Lancé par un humain.
- Pour les étapes sensibles.
