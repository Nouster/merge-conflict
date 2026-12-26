---
mot: INPUT
titre: INPUT
niveau: 1
voir_aussi: ["INJECTION", "PREPAREE", "OUTPUT"]
docs:
  - titre: "Documentation PostgreSQL – PREPARE"
    url: https://www.postgresql.org/docs/current/sql-prepare.html
defis:
  - affirmation: "L’entrée est ce qu’un programme reçoit, comme une saisie utilisateur."
    reponse: vrai
    explication: "Une saisie est une entrée du programme."
    phrase: "L’entrée arrive du monde extérieur."
  - affirmation: "On peut coller la saisie de l’utilisateur dans le texte SQL sans risque."
    reponse: faux
    explication: "Collée dans le SQL, elle devient du code exécuté : c’est l’injection."
    phrase: "Concaténer la saisie dans le SQL : c’est la porte ouverte à l’injection."
---

## Définition

Une **entrée** (en anglais *input*) est une donnée reçue par le programme. Pour l’insérer dans une requête, on utilise des paramètres liés (`?` ou `$1`), jamais une concaténation de texte.

## Analogie

Un guichet : on accepte le formulaire, mais on ne laisse pas la personne écrire elle-même dans le registre.

## En pratique

```text
-- Dans le code de l’application, la saisie est un paramètre :
--   SELECT nom FROM client WHERE nom = ?
-- et jamais « ... WHERE nom = '" + saisie + "' »
```

## Pièges courants

- Concaténer la saisie dans le SQL : c’est la porte ouverte à l’injection.
- Croire qu’une validation côté interface suffit : la base doit aussi protéger.

## À retenir

- L’entrée arrive du monde extérieur.
- Passer la saisie en paramètre.
- Ne jamais concaténer une saisie dans du SQL.
