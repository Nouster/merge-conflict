---
mot: CNIL
titre: CNIL
niveau: 1
voir_aussi: [RGPD, CONSENTEMENT, EFFACEMENT]
docs:
  - titre: CNIL
    url: https://www.cnil.fr/fr
defis:
  - affirmation: "La CNIL ne peut que donner des conseils."
    reponse: faux
    explication: "Elle contrôle et sanctionne."
    phrase: "La CNIL contrôle et peut sanctionner."
  - affirmation: "On peut porter plainte auprès de la CNIL."
    reponse: vrai
    explication: "En ligne, gratuitement."
    phrase: "Chacun peut lui adresser une plainte en ligne."
---

## Définition

La **CNIL** (Commission nationale de l'informatique et des libertés) est l'autorité française de **protection des données**. Elle conseille, **contrôle** et peut **sanctionner** par des amendes. On peut lui adresser une plainte en ligne quand un service ne respecte pas ses droits.

## Analogie

L'arbitre d'un match : il rappelle les règles et peut sortir un carton.

## En pratique

```bash
# Une violation de données se notifie à la CNIL sous 72 heures
date -d "+72 hours" "+Date limite de notification : %d/%m/%Y %H:%M"
```

## Pièges courants

- Croire que la CNIL ne fait que conseiller.
- Oublier le délai de 72 heures pour notifier une fuite.

## À retenir

- La CNIL contrôle et peut sanctionner.
- Chacun peut lui adresser une plainte en ligne.
