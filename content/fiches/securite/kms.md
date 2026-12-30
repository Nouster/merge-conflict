---
mot: KMS
titre: "KMS (gestion de clés)"
niveau: 3
voir_aussi: [HSM, VAULT, ENCRYPT, ROTATION]
docs:
  - titre: "OWASP – Key Management"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html
defis:
  - affirmation: "Avec un KMS, l'application doit stocker la clé maîtresse dans son code."
    reponse: faux
    explication: "La clé maîtresse reste dans le service."
    phrase: "La clé maîtresse ne quitte pas le KMS."
  - affirmation: "Un KMS journalise les usages des clés."
    reponse: vrai
    explication: "On sait qui a déchiffré quoi."
    phrase: "Un KMS contrôle et trace l'usage des clés."
---

## Définition

Un **KMS** (*Key Management Service*) **crée, garde et fait tourner les clés** de chiffrement, et contrôle **qui peut les utiliser**. Avec le chiffrement d'enveloppe, il protège les clés qui chiffrent les données.

## Analogie

Le gardien du trousseau : il ouvre pour les personnes autorisées et note chaque passage.

## En pratique

```bash
aws kms generate-data-key --key-id alias/app --key-spec AES_256
```

## Pièges courants

- Donner à tout le monde le droit de déchiffrer.
- Supprimer une clé encore utilisée : les données sont perdues.

## À retenir

- La clé maîtresse ne quitte pas le KMS.
- Un KMS contrôle et trace l'usage des clés.
- Clés centralisées, droits et traces.
