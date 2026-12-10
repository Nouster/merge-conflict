---
mot: INGENIERIE
titre: Ingénierie sociale
niveau: 1
voir_aussi: [HAMECONNAGE, URGENCE, USURPATION]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "L'ingénierie sociale demande de grandes compétences techniques."
    reponse: faux
    explication: "Elle s'appuie sur la psychologie."
    phrase: "L'ingénierie sociale s'appuie sur la psychologie, pas sur la technique."
  - affirmation: "Un faux technicien au téléphone relève de l'ingénierie sociale."
    reponse: vrai
    explication: "Il manipule, il ne pirate pas."
    phrase: "Un faux technicien au téléphone en est un exemple typique."
---

## Définition

L'**ingénierie sociale** manipule les **personnes** plutôt que les machines : se faire passer pour le support, jouer sur l'urgence, la peur, l'autorité ou la serviabilité. Elle coûte peu à l'attaquant et contourne les meilleures défenses techniques.

## Analogie

L'escroc qui se fait ouvrir la porte en tenue de livreur, sans toucher à la serrure.

## En pratique

```yaml
# Procédure du support : réinitialiser un accès demandé par téléphone
reinitialisation:
  verifier_identite: rappel_au_numero_de_l_annuaire   # jamais celui donné par l'appelant
  validation_manager: obligatoire
  urgence_invoquee: ne_change_rien
```

## Pièges courants

- Donner un code ou un accès parce que l'appel « vient du support ».
- Croire qu'on est trop malin pour se faire manipuler.

## À retenir

- L'ingénierie sociale s'appuie sur la psychologie, pas sur la technique.
- Un faux technicien au téléphone en est un exemple typique.
