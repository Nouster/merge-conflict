---
mot: CLEPRIVEE
titre: Clé privée
niveau: 2
voir_aussi: [CLEPUBLIQUE, RSA, ROTATION]
docs:
  - titre: ANSSI – Mécanismes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "On peut retrouver la clé privée à partir de la clé publique."
    reponse: faux
    explication: "C'est justement impossible en pratique."
    phrase: "La clé privée ne quitte jamais son propriétaire."
  - affirmation: "Une clé privée volée doit être révoquée et remplacée."
    reponse: vrai
    explication: "Le voleur peut signer à ta place."
    phrase: "Une clé privée volée se révoque et se remplace."
---

## Définition

La **clé privée** est la moitié **secrète** d'une paire : elle **déchiffre** et **signe**. Elle ne quitte jamais son propriétaire et se protège par une phrase de passe ou un boîtier matériel. Si elle fuit, il faut la **révoquer** et en créer une nouvelle.

## Analogie

La seule clé qui ouvre la boîte aux lettres : on ne la prête à personne.

## En pratique

```bash
chmod 600 ~/.ssh/id_projet   # lisible par son seul propriétaire
```

## Pièges courants

- Committer une clé privée dans un dépôt Git.
- Garder une clé privée sans phrase de passe sur un portable.

## À retenir

- La clé privée ne quitte jamais son propriétaire.
- Une clé privée volée se révoque et se remplace.
