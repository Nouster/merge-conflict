---
mot: SPRAYING
titre: Password spraying
niveau: 2
voir_aussi: [BRUTEFORCE, STUFFING, LOCKOUT]
docs:
  - titre: OWASP – Credential Stuffing Prevention
    url: https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Le password spraying essaie des milliers de mots de passe sur un seul compte."
    reponse: faux
    explication: "Il fait l'inverse : peu de mots de passe, beaucoup de comptes."
    phrase: "Le spraying essaie un mot de passe courant sur de nombreux comptes."
  - affirmation: "Un blocage par compte détecte mal le password spraying."
    reponse: vrai
    explication: "Chaque compte ne reçoit que quelques échecs."
    phrase: "Il faut aussi surveiller les échecs globaux."
---

## Définition

Le **password spraying** essaie **un même mot de passe très courant sur une multitude de comptes**. En restant à une ou deux tentatives par compte, l'attaquant évite les blocages.

## Analogie

Essayer la clé sous le paillasson de chaque maison de la rue, plutôt que mille clés sur une seule porte.

## En pratique

```yaml
# Règle de détection (schématique)
alerte: password-spraying
condition:
  comptes_distincts_en_echec: "> 20"
  meme_adresse_source: true
  fenetre: 10m
```

## Pièges courants

- Ne compter les échecs que par compte.
- Autoriser les mots de passe saisonniers et le nom de l'entreprise.

## À retenir

- Le spraying essaie un mot de passe courant sur de nombreux comptes.
- Il faut aussi surveiller les échecs globaux.
- Un mot de passe, beaucoup de comptes.
- Parades : MFA, liste de mots de passe interdits, détection globale.
