---
mot: SALT
titre: SALT
niveau: 2
voir_aussi: [ENCRYPTION, PASSWORD]
docs:
  - titre: Documentation PostgreSQL – pgcrypto
    url: https://www.postgresql.org/docs/current/pgcrypto.html
defis:
  - affirmation: "Le sel doit être gardé secret au même titre que le mot de passe."
    reponse: faux
    explication: "Le sel est stocké avec le hachage ; c'est son unicité qui protège."
    phrase: "Croire qu'un sel doit rester secret : il est stocké avec le hachage, et c'est son unicité qui compte."
  - affirmation: "Un sel différent par utilisateur rend inutile une table précalculée."
    reponse: vrai
    explication: "Deux mots de passe identiques ne donnent plus la même empreinte."
    phrase: "Un sel différent par utilisateur rend inutile une table précalculée."
---

## Définition

**Un sel** (*salt*) est une valeur aléatoire ajoutée à un mot de passe avant de le hacher. Chaque utilisateur a le sien : deux mots de passe identiques donnent deux empreintes différentes, et une table précalculée ne sert plus.

## Analogie

Une étiquette unique collée sur chaque colis avant l'emballage : deux colis identiques ne se ressemblent plus une fois étiquetés.

## En pratique

```text
-- PostgreSQL avec l'extension pgcrypto
SELECT crypt('motdepasse', gen_salt('bf'));
-- le sel est généré et stocké dans le résultat : pas besoin de le gérer à part
```

## Pièges courants

- Croire qu'un sel doit rester secret : il est stocké avec le hachage, et c'est son unicité qui compte.
- Utiliser un hachage rapide seul, comme SHA-256 : pour les mots de passe, préférer bcrypt ou Argon2.

## À retenir

- Un sel différent par utilisateur rend inutile une table précalculée.
- Le sel est stocké à côté du hachage.
- Pour un mot de passe, on utilise un algorithme lent conçu pour cela.
