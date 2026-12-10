---
mot: VERIFIED
titre: Verified
niveau: 3
voir_aussi: [SIGNATURE, GPG, PROTECTION, CLE]
docs:
  - titre: GitHub – À propos de la vérification des signatures
    url: https://docs.github.com/fr/authentication/managing-commit-signature-verification/about-commit-signature-verification
defis:
  - affirmation: "Un commit « Verified » est forcément correct."
    reponse: faux
    explication: "Il garantit seulement son auteur, pas la qualité du code."
    phrase: "Croire qu'il garantit un code sûr : seule l'identité de l'auteur est attestée."
  - affirmation: "Un commit signé avec une clé inconnue apparaît « Unverified »."
    reponse: vrai
    explication: "GitHub ne trouve pas la clé publique correspondante."
    phrase: "Exigible par la protection de branche."
---

## Définition

Le badge **« Verified »** de GitHub signifie que le commit est **signé** et que la signature **correspond à une clé publique connue** du compte. La protection de branche peut l'**exiger**.

## Analogie

Le tampon « certifié conforme » : il atteste l'origine, pas le contenu.

## En pratique

```bash
git log --show-signature -1         # « Good signature from ... »
git verify-commit a1b2c3d           # vérifie un commit précis
git tag -v v1.4.0                   # vérifie un tag signé
```

## Pièges courants

- Croire qu'il garantit un code sûr : seule l'identité de l'auteur est attestée.
- Oublier d'ajouter la clé publique : tous les commits restent « Unverified ».

## À retenir

- Atteste l'auteur, pas la qualité.
- Exigible par la protection de branche.
