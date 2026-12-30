---
mot: UPDATE
titre: "Mise à jour (update)"
niveau: 1
voir_aussi: ["CREATE", "SAVE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un UPDATE sans WHERE modifie toute la table."
    reponse: vrai
    explication: "Sans filtre, chaque ligne est concernée."
    phrase: "Modifie l'existant"
  - affirmation: "UPDATE crée toujours une nouvelle ligne."
    reponse: faux
    explication: "Il modifie des lignes déjà présentes."
    phrase: "Le confondre avec `INSERT` : `UPDATE` ne crée pas de ligne."
---

## Définition

**UPDATE** modifie les lignes existantes ; sans clause WHERE, il touche toute la table.

## Analogie

Comme corriger l'adresse sur une fiche déjà classée.

## En pratique

```text
-- modifie le nom du client numéro 1
UPDATE client SET nom = 'Ana' WHERE id = 1;
```

## Pièges courants

- Oublier `WHERE` : toutes les lignes sont modifiées.
- Le confondre avec `INSERT` : `UPDATE` ne crée pas de ligne.

## À retenir

- Modifie l'existant
- Filtrer avec WHERE
