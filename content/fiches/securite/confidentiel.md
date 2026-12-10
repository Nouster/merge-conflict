---
mot: CONFIDENTIEL
titre: Confidentialité
niveau: 1
voir_aussi: [RGPD, CHIFFRER, ROLE]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Une donnée confidentielle est forcément chiffrée."
    reponse: faux
    explication: "Le chiffrement est un moyen parmi d'autres."
    phrase: "La confidentialité est l'un des trois piliers, avec intégrité et disponibilité."
  - affirmation: "La confidentialité est l'un des trois piliers de la sécurité."
    reponse: vrai
    explication: "Avec l'intégrité et la disponibilité."
    phrase: "Le chiffrement n'est qu'un moyen parmi d'autres."
---

## Définition

Une information **confidentielle** n'est accessible qu'aux **personnes autorisées**. C'est le C de la triade **CIA** : confidentialité, intégrité, disponibilité. On la protège par le contrôle d'accès, le chiffrement et la sensibilisation.

## Analogie

Une lettre sous pli cacheté, adressée à une seule personne.

## En pratique

```bash
chgrp rh salaires.csv   # le fichier appartient au groupe rh
chmod 640 salaires.csv  # lecture pour ce groupe, rien pour les autres
```

## Pièges courants

- Croire que le chiffrement seul suffit si tout le monde a la clé.
- Oublier les copies : exports, sauvegardes, captures d'écran.

## À retenir

- La confidentialité est l'un des trois piliers, avec intégrité et disponibilité.
- Le chiffrement n'est qu'un moyen parmi d'autres.
