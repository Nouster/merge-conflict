---
mot: MITIGATION
titre: Contre-mesure
niveau: 3
voir_aussi: [RISK, RESIDUAL, STRIDE]
docs:
  - titre: OWASP – Threat Modeling Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
defis:
  - affirmation: "Une parade doit supprimer complètement la menace."
    reponse: faux
    explication: "Elle peut seulement la réduire."
    phrase: "Une parade réduit une menace, sans forcément la supprimer."
  - affirmation: "Chaque menace retenue reçoit une parade ou une acceptation écrite."
    reponse: vrai
    explication: "Rien ne reste sans décision."
    phrase: "Chaque menace reçoit une parade ou une acceptation écrite."
---

## Définition

Une **parade** (contre-mesure) est une mesure prévue **en face** d'une menace pour la **réduire** : chiffrement contre la fuite, limitation de débit contre le déni de service, contrôle de rôle contre l'élévation. Chaque menace retenue reçoit une parade ou une **acceptation** écrite.

## Analogie

Le parapluie face à la pluie : il ne l'arrête pas, il évite d'être trempé.

## En pratique

```yaml
- menace: rafale de tentatives de connexion
  parade: limitation à 5 essais par minute et par compte
  responsable: equipe-api
  ticket: SEC-142
```

## Pièges courants

- Écrire une parade sans responsable ni échéance.
- Croire qu'une menace est réglée parce qu'une parade est notée.

## À retenir

- Une parade réduit une menace, sans forcément la supprimer.
- Chaque menace reçoit une parade ou une acceptation écrite.
