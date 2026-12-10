---
mot: REVOQUER
titre: Révoquer un accès
niveau: 3
voir_aussi: [ROTATION, JETON, CERTIFICAT]
docs:
  - titre: OWASP – Secrets Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
defis:
  - affirmation: "On révoque seulement les secrets dont on est sûr qu'ils ont été volés."
    reponse: faux
    explication: "Tous ceux que l'attaquant a pu voir."
    phrase: "On révoque tous les secrets que l'attaquant a pu voir."
  - affirmation: "Révoquer un certificat le rend invalide avant sa date de fin."
    reponse: vrai
    explication: "Les clients le refusent."
    phrase: "Un certificat révoqué est refusé avant sa date de fin."
---

## Définition

**Révoquer**, c'est **annuler** un accès avant son terme : jeton d'API, session, clé SSH, certificat. Après un incident, on révoque **tous** les secrets que l'attaquant a **pu** voir, même sans preuve de vol, puis on en émet de nouveaux.

## Analogie

Faire opposition sur une carte bancaire perdue, sans attendre de voir un achat suspect.

## En pratique

```bash
# Retirer une clé SSH peut-être volée des clés autorisées du serveur
sed -i '/lea@ancien-portable/d' ~/.ssh/authorized_keys
```

## Pièges courants

- Révoquer seulement les secrets dont le vol est prouvé.
- Révoquer sans prévoir le remplacement : le service tombe.

## À retenir

- On révoque tous les secrets que l'attaquant a pu voir.
- Un certificat révoqué est refusé avant sa date de fin.
