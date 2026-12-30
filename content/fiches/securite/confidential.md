---
mot: CONFIDENTIAL
titre: "Confidentiel"
niveau: 1
voir_aussi: [DATA, ACCESS, ENCRYPT]
docs:
  - titre: ANSSI – Glossaire
    url: https://cyber.gouv.fr/glossaire
defis:
  - affirmation: "Écrire « confidentiel » sur un fichier suffit à le protéger."
    reponse: faux
    explication: "Sans contrôle, il reste lisible."
    phrase: "Une étiquette ne protège pas : les accès doivent être restreints."
  - affirmation: "Le chiffrement aide à préserver la confidentialité."
    reponse: vrai
    explication: "Sans la clé, le contenu est illisible."
    phrase: "La confidentialité s'obtient par le contrôle d'accès et le chiffrement."
---

## Définition

Une information **confidential** (confidentielle) n'est **accessible qu'aux personnes autorisées**. La confidentialité est un des trois piliers, avec l'intégrité et la disponibilité.

## Analogie

Une lettre cachetée au nom d'un seul destinataire.

## En pratique

```yaml
document: contrat.pdf
classification: confidentiel
lecteurs: [direction, juridique]
```

## Pièges courants

- Marquer « confidentiel » sans restreindre les accès.
- Discuter d'informations sensibles dans un lieu public.

## À retenir

- Une étiquette ne protège pas : les accès doivent être restreints.
- La confidentialité s'obtient par le contrôle d'accès et le chiffrement.
