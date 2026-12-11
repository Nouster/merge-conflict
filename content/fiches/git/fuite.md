---
mot: FUITE
titre: Fuite de secret
niveau: 3
voir_aussi: [SECRET, ROTATION, TOKEN, FORCEPUSH]
docs:
  - titre: GitHub – Secret scanning
    url: https://docs.github.com/fr/code-security/secret-scanning/introduction/about-secret-scanning
defis:
  - affirmation: "Après une fuite, réécrire l'historique suffit à protéger le secret."
    reponse: faux
    explication: "Des copies et des forks peuvent l'avoir : il faut le révoquer."
    phrase: "Commencer par nettoyer l'historique et laisser le secret actif."
  - affirmation: "Des robots analysent les dépôts publics en quelques minutes."
    reponse: vrai
    explication: "Une clé poussée peut être utilisée presque aussitôt."
    phrase: "Puis nettoyer et prévenir."
---

## Définition

Une **fuite de secret** survient quand un **mot de passe, une clé ou un jeton devient public** (push sur un dépôt public, capture d'écran…). Le premier geste est de le **révoquer**, le second de nettoyer.

## Analogie

Un code de carte bancaire lu par-dessus l'épaule : peu importe qu'on se cache ensuite, il faut changer de carte.

## En pratique

```bash
git push origin main                  # le secret est parti
# 1. révoquer le secret sur la plateforme concernée
# 2. en émettre un nouveau, et le ranger hors du dépôt
git log -S"AKIA" --all --oneline      # retrouver les commits concernés
```

## Pièges courants

- Commencer par nettoyer l'historique et laisser le secret actif.
- Penser qu'un dépôt privé est à l'abri : les accès changent, les copies restent.

## À retenir

- Révoquer avant tout.
- Puis nettoyer et prévenir.
