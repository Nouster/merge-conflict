---
mot: GSON
titre: "Gson"
niveau: 2
voir_aussi: [RETROFIT, CONSUMES]
docs:
  - titre: "Gson (dépôt officiel Google)"
    url: https://github.com/google/gson
defis:
  - affirmation: "Gson écrit la clé d'un champ null dans le JSON, avec la valeur null."
    reponse: faux
    explication: "Par défaut, Gson omet les champs null ; la clé n'apparaît donc pas."
    phrase: "Un champ null est omis par défaut : la clé n'apparaît pas dans le JSON."
  - affirmation: "Gson ignore les champs marqués transient."
    reponse: vrai
    explication: "Par défaut, un champ transient n'est ni écrit ni lu."
    phrase: "Gson ignore les champs transient : ils ne sont ni écrits ni lus."
---

## Définition

**Gson** transforme un objet Java en JSON (toJson) et l'inverse (fromJson), à partir de ses champs.

## Analogie

Un traducteur qui relit une lettre dans une langue et la réécrit dans une autre, sans en changer le sens.

## En pratique

```text
Gson gson = new Gson();
String json = gson.toJson(utilisateur);
Utilisateur u = gson.fromJson(json, Utilisateur.class);
```

## Pièges courants

- Gson ignore les champs transient : ils ne sont ni écrits ni lus.
- Un champ null est omis par défaut : la clé n'apparaît pas dans le JSON.

## À retenir

- Gson = conversion objet ↔ JSON par les champs.
- Il ne demande pas d'annotations pour les cas simples.
