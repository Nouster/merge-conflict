---
mot: ENCRYPTION
titre: ENCRYPTION
niveau: 2
voir_aussi: [PASSWORD, SECRET, SSL]
docs:
  - titre: Documentation PostgreSQL – pgcrypto
    url: https://www.postgresql.org/docs/current/pgcrypto.html
defis:
  - affirmation: "« Un texte chiffré se lit sans clé, comme un haché. »"
    reponse: faux
    explication: "Un chiffrement se défait avec la clé ; un haché est à sens unique."
    phrase: "Chiffrer n'est pas hacher : un texte chiffré se déchiffre avec la clé."
  - affirmation: "« Sans la clé, des données chiffrées restent illisibles. »"
    reponse: vrai
    explication: "C'est le but du chiffrement."
    phrase: "Sans la clé, les données chiffrées restent illisibles."
---

## Définition

Le **chiffrement** transforme une donnée en un texte illisible, qui ne redevient lisible qu'avec une **clé**. Il protège les données même si quelqu'un obtient le fichier ou la sauvegarde.

## Analogie

Un coffre-fort : le contenu reste secret, sauf pour qui possède la clé.

## En pratique

```text
-- PostgreSQL, extension pgcrypto
SELECT pgp_sym_decrypt(pgp_sym_encrypt('donnee', 'cle'), 'cle');  -- donnee
```

## Pièges courants

- Chiffrer n'est pas hacher : un texte chiffré se déchiffre avec la clé.
- Ranger la clé à côté des données : le chiffrement ne protège plus grand-chose.

## À retenir

- Sans la clé, les données chiffrées restent illisibles.
- Stocker la clé séparément des données.
- Pour un mot de passe, on hache (sens unique) plutôt que de chiffrer.
