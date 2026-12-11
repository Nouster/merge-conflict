---
mot: ROTATION
titre: Rotation de secrets
niveau: 3
voir_aussi: [SECRET, TOKEN, FUITE, CLE]
docs:
  - titre: OWASP – Gestion des secrets
    url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
defis:
  - affirmation: "On ne change un secret que lorsqu'on sait qu'il a fuité."
    reponse: faux
    explication: "On le renouvelle aussi régulièrement, par précaution."
    phrase: "Révoquer l'ancien avant d'avoir déployé le nouveau : le service tombe."
  - affirmation: "Un secret à courte durée de vie limite les dégâts d'une fuite."
    reponse: vrai
    explication: "Même volé, il devient vite inutile."
    phrase: "Immédiat après une fuite."
---

## Définition

La **rotation** consiste à **remplacer régulièrement** une clé, un jeton ou un mot de passe par un nouveau. Un secret volé n'est alors utile que **peu de temps**. Elle est **immédiate** après une fuite.

## Analogie

Changer les serrures à intervalles réguliers : une clé perdue n'ouvre plus la porte.

## En pratique

```bash
# 1. créer un nouveau jeton dans les réglages de la plateforme
# 2. le mettre à jour dans les secrets de la CI
# 3. révoquer l'ancien
gh secret set DEPLOY_TOKEN < nouveau_jeton.txt
```

## Pièges courants

- Révoquer l'ancien avant d'avoir déployé le nouveau : le service tombe.
- Garder le même jeton des années : une fuite non détectée devient une fuite sans fin.

## À retenir

- Remplacer à intervalles réguliers.
- Immédiat après une fuite.
