---
mot: RESIDUAL
titre: Risque résiduel
niveau: 3
voir_aussi: [RISK, MITIGATION, IMPACT]
docs:
  - titre: ANSSI – Méthode EBIOS Risk Manager
    url: https://cyber.gouv.fr/la-methode-ebios-risk-manager
defis:
  - affirmation: "Après les parades, le risque est nul."
    reponse: faux
    explication: "Il en reste toujours une part."
    phrase: "Il reste toujours un risque résiduel."
  - affirmation: "Le risque résiduel doit être accepté par une personne qui en a l'autorité."
    reponse: vrai
    explication: "Pas par défaut."
    phrase: "Il est accepté par une personne qui en a l'autorité."
---

## Définition

Le **risque résiduel** est ce qui **reste** une fois les parades en place. Il n'est jamais nul. Il doit être **écrit** et **accepté** par quelqu'un qui en a l'autorité, en connaissance de cause, puis revu quand le contexte change.

## Analogie

Après la ceinture et l'airbag, conduire comporte encore un petit risque, qu'on accepte.

## En pratique

```yaml
risque: vol de session
avant_parades: fort
parades: [cookie HttpOnly, sessions de 30 min, renouvellement à la connexion]
residuel: faible
accepte_par: responsable securite
revue: tous les 12 mois
```

## Pièges courants

- Croire qu'un risque est nul après quelques parades.
- Laisser le risque résiduel sans responsable.

## À retenir

- Il reste toujours un risque résiduel.
- Il est accepté par une personne qui en a l'autorité.
