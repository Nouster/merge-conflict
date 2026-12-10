---
mot: PAGER
titre: Pager
niveau: 3
voir_aussi: [ASTREINTE, ALERTE, ACK]
docs:
  - titre: Google SRE Book – Being On-Call
    url: https://sre.google/sre-book/being-on-call/
defis:
  - affirmation: "Toutes les alertes doivent faire sonner le pager."
    reponse: faux
    explication: "Seules celles qui demandent une action immédiate."
    phrase: "Seules les alertes qui demandent une action immédiate font sonner le pager."
  - affirmation: "Être « pagé », c'est être prévenu par l'outil d'astreinte."
    reponse: vrai
    explication: "Souvent la nuit."
    phrase: "Être « pagé », c'est être prévenu par l'outil d'astreinte."
---

## Définition

Le **pager** (bipeur) était le petit appareil des médecins de garde. Aujourd'hui, c'est l'**appli d'astreinte** qui fait sonner le téléphone quand une alerte grave se déclenche.

## Analogie

La sirène de la caserne : elle ne sonne que pour un vrai départ.

## En pratique

```yaml
# Alertmanager : seules les alertes critiques font sonner le pager
route:
  receiver: equipe-mail
  routes:
    - matchers: ['severite="critique"']
      receiver: pager-astreinte
```

## Pièges courants

- Faire sonner le pager pour une alerte qui peut attendre le matin.
- Laisser une alerte sonner sans runbook.

## À retenir

- Seules les alertes qui demandent une action immédiate font sonner le pager.
- Être « pagé », c'est être prévenu par l'outil d'astreinte.
