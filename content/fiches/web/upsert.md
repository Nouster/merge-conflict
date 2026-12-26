---
mot: UPSERT
titre: "Upsert"
niveau: 2
voir_aussi: [REPLACE, CRUD]
docs:
  - titre: "MDN – Glossaire : CRUD"
    url: https://developer.mozilla.org/en-US/docs/Glossary/CRUD
defis:
  - affirmation: "Sans clé d'unicité, un upsert risque d'insérer un doublon au lieu de modifier."
    reponse: vrai
    explication: "C'est la clé d'unicité qui permet à la base de reconnaître la ligne existante."
    phrase: "Oublier la clé d'unicité : sans elle, l'upsert insère un doublon au lieu de modifier."
  - affirmation: "Un insert simple modifie la ligne si elle existe déjà."
    reponse: faux
    explication: "Un insert simple tente de créer une ligne ; si elle existe, il échoue."
    phrase: "Confondre upsert et insert simple : l'insert échoue si la ligne existe déjà."
---

## Définition

Un **upsert** insère une ligne si elle n'existe pas, sinon la modifie, en une seule opération. Son nom combine **update** et **insert**.

## Analogie

Un carnet de contacts : on ajoute la personne si elle manque, sinon on corrige sa fiche.

## En pratique

```bash
cat <<'SQL' | psql
INSERT INTO users (id, nom) VALUES (42, 'Ada')
ON CONFLICT (id) DO UPDATE SET nom = EXCLUDED.nom;
SQL
```

## Pièges courants

- Oublier la clé d'unicité : sans elle, l'upsert insère un doublon au lieu de modifier.
- Confondre upsert et insert simple : l'insert échoue si la ligne existe déjà.

## À retenir

- Upsert = insérer ou modifier, en une opération.
- Il s'appuie sur une clé d'unicité.
