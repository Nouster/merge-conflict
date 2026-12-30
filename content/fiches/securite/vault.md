---
mot: VAULT
titre: Coffre de secrets
niveau: 1
voir_aussi: [ENCRYPT, PASSWORD]
docs:
  - titre: Bitwarden – Chiffrement de bout en bout
    url: https://bitwarden.com/help/bitwarden-security-white-paper/
defis:
  - affirmation: "Si l'éditeur du coffre est piraté, tous tes secrets sont lisibles."
    reponse: faux
    explication: "Ils restent chiffrés par ta clé maître."
    phrase: "Les secrets restent chiffrés même si l'éditeur est piraté."
  - affirmation: "Un coffre peut aussi garder des clés d'API ou des codes de récupération."
    reponse: vrai
    explication: "Pas seulement des mots de passe."
    phrase: "Un coffre garde aussi clés d'API et codes de récupération."
---

## Définition

Un **coffre** (vault) est un espace **chiffré** qui garde des secrets : mots de passe, clés d'API. Un gestionnaire de mots de passe chiffre le sien sur l'appareil ; côté serveur, un service comme HashiCorp Vault délivre les secrets selon des droits et journalise les accès.

## Analogie

Un coffre-fort à la banque : la banque garde la boîte, toi seul as la clé.

## En pratique

```bash
# Lire un secret dans un coffre Bitwarden depuis un script
bw get password "compte-banque"
```

## Pièges courants

- Garder les codes de récupération dans un fichier texte sur le bureau.
- Oublier le secret maître sans avoir prévu de solution de secours.

## À retenir

- Les secrets restent chiffrés même si l'éditeur est piraté.
- Un coffre garde aussi clés d'API et codes de récupération.
