---
mot: "NULL"
titre: "Null YAML"
niveau: 1
voir_aussi: [COMMENT, LABEL, SCHEDULE]
docs:
  - titre: "yaml.org – Null YAML"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "En YAML, `~` signifie aucune valeur."
    reponse: vrai
    explication: "En YAML, on l'écrit `null` ou `~`."
    phrase: "Absence de valeur."
  - affirmation: "Une chaîne vide est la même chose que null."
    reponse: faux
    explication: "Une clé oubliée et une clé nulle ne se traitent pas toujours pareil."
    phrase: "Une chaîne vide n'est pas null : elle existe, avec zéro caractère."
---

## Définition

**null** signifie « aucune valeur ». En YAML, on l'écrit `null` ou `~`.

## Analogie

Une case de formulaire laissée vide.

## En pratique

```yaml
proxy: null    # pas de valeur
nom: ""        # texte vide
```

## Pièges courants

- Une chaîne vide n'est pas null : elle existe, avec zéro caractère.
- Une clé oubliée et une clé nulle ne se traitent pas toujours pareil.

## À retenir

- Absence de valeur.
- S'écrit `null` ou `~`.
