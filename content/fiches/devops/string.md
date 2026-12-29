---
mot: STRING
titre: "Chaîne de caractères"
niveau: 2
voir_aussi: [COMMENT, LABEL, PERMISSIONS]
docs:
  - titre: "yaml.org – Chaîne de caractères"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "`\"3.10\"` entre guillemets reste un texte."
    reponse: vrai
    explication: "En YAML, les guillemets évitent qu'elle soit lue autrement."
    phrase: "Du texte."
  - affirmation: "Sans guillemets, `3.10` garde son zéro."
    reponse: faux
    explication: "`:` suivi d'un espace dans un texte nu casse le fichier."
    phrase: "`3.10` sans guillemets devient `3.1`."
---

## Définition

Une **chaîne** est du texte. En YAML, les guillemets évitent qu'elle soit lue autrement.

## Analogie

Une étiquette écrite en toutes lettres.

## En pratique

```yaml
python-version: "3.10"   # texte, pas le nombre 3.1
```

## Pièges courants

- `3.10` sans guillemets devient `3.1`.
- `:` suivi d'un espace dans un texte nu casse le fichier.

## À retenir

- Du texte.
- Guillemets en cas de doute.
