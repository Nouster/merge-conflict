---
mot: SIGNATURE
titre: Signature de commit
niveau: 3
voir_aussi: [GPG, VERIFIED, CLE, TAG]
docs:
  - titre: Documentation Git – Signer son travail
    url: https://git-scm.com/book/fr/v2/Utilitaires-Git-Signer-votre-travail
defis:
  - affirmation: "`user.name` prouve qui a écrit un commit."
    reponse: faux
    explication: "N'importe qui peut le régler à la valeur qu'il veut : seule une signature prouve l'auteur."
    phrase: "Croire que le nom de l'auteur est une preuve : il est trivial à usurper."
  - affirmation: "`git log --show-signature` vérifie les signatures."
    reponse: vrai
    explication: "Il dit si chaque commit est signé et si la signature est valide."
    phrase: "`commit.gpgsign true` pour signer par défaut."
---

## Définition

Une **signature de commit** (`git commit -S`) est une **preuve cryptographique** que le commit vient bien de la personne qui détient la **clé privée**. Sans elle, le nom de l'auteur n'est qu'une déclaration.

## Analogie

Un sceau sur une lettre : n'importe qui peut écrire un nom, seul le détenteur du sceau peut l'apposer.

## En pratique

```bash
git config --global user.signingkey 3AA5C34371567BD2
git config --global commit.gpgsign true      # signer tous les commits
git commit -m "Corrige la TVA"                # signé automatiquement
git log --show-signature -1
```

## Pièges courants

- Croire que le nom de l'auteur est une preuve : il est trivial à usurper.
- Perdre la clé privée : on ne peut plus signer avec la même identité.

## À retenir

- Prouve l'auteur, via la clé privée.
- `commit.gpgsign true` pour signer par défaut.
