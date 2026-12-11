---
mot: JSONIGNORE
titre: "@JsonIgnore"
niveau: 2
voir_aussi: [JACKSON, SERIALISER, JSON]
docs:
  - titre: Jackson – @JsonIgnore
    url: https://github.com/FasterXML/jackson-annotations
defis:
  - affirmation: "`@JsonIgnore` supprime le champ de la base de données."
    reponse: faux
    explication: "Il le cache seulement dans le JSON."
    phrase: "`@JsonIgnore` cache le champ dans le JSON, il ne le supprime pas."
  - affirmation: "Un DTO séparé est souvent plus sûr qu'un `@JsonIgnore`."
    reponse: vrai
    explication: "On n'expose que ce qu'on a choisi."
    phrase: "Un DTO dédié est souvent plus sûr pour choisir ce qu'on expose."
---

## Définition

**@JsonIgnore** demande à Jackson d'**ignorer** un champ : il n'apparaît plus dans le JSON produit, et n'est pas lu dans le JSON reçu. Le champ existe toujours en Java et en base. Pour les données sensibles, un objet de réponse dédié (DTO) est souvent plus sûr.

## Analogie

Le bandeau noir sur un document administratif : l'information existe, elle n'est juste pas montrée.

## En pratique

```json
{ "id": 7, "email": "lea@exemple.fr" }
```

## Pièges courants

- Oublier `@JsonIgnore` sur un mot de passe haché, qui part dans chaque réponse.
- Compter sur `@JsonIgnore` pour supprimer une donnée.

## À retenir

- `@JsonIgnore` cache le champ dans le JSON, il ne le supprime pas.
- Un DTO dédié est souvent plus sûr pour choisir ce qu'on expose.
