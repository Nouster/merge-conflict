---
mot: PSEUDONYME
titre: Pseudonymisation
niveau: 1
voir_aussi: [MINIMISER, HACHAGE, RGPD]
docs:
  - titre: CNIL – Pseudonymisation
    url: https://www.cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles
defis:
  - affirmation: "Une donnée pseudonymisée n'est plus personnelle."
    reponse: faux
    explication: "On peut encore remonter à la personne."
    phrase: "Une donnée pseudonymisée reste une donnée personnelle."
  - affirmation: "La table de correspondance doit être gardée à part."
    reponse: vrai
    explication: "Sinon la protection ne sert à rien."
    phrase: "La table de correspondance se garde à part."
---

## Définition

**Pseudonymiser**, c'est remplacer ce qui identifie directement une personne (nom, e-mail) par un **code**. On peut encore **remonter** à la personne avec la table de correspondance : la donnée reste donc **personnelle**. C'est une bonne protection, mais pas une anonymisation.

## Analogie

Un dossier médical où le nom est remplacé par un numéro, la liste des numéros étant gardée au coffre.

## En pratique

```sql
-- Les analystes ne voient que le code ; la correspondance est dans une autre base
CREATE TABLE consultations_pseudo (code_patient TEXT, age INT, diagnostic TEXT);
INSERT INTO consultations_pseudo VALUES ('P-7F3A', 34, 'grippe');
SELECT code_patient, age, diagnostic FROM consultations_pseudo;
```

## Pièges courants

- Croire qu'une donnée pseudonymisée sort du champ du RGPD.
- Garder la table de correspondance au même endroit que les données.

## À retenir

- Une donnée pseudonymisée reste une donnée personnelle.
- La table de correspondance se garde à part.
