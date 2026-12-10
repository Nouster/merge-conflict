---
mot: NOTNULL
titre: "@NotNull"
niveau: 2
voir_aussi: [VALID, BADREQUEST, REQUESTBODY]
docs:
  - titre: Jakarta Bean Validation – @NotNull
    url: https://jakarta.ee/specifications/bean-validation/3.0/apidocs/jakarta/validation/constraints/notnull
defis:
  - affirmation: "`@NotNull` refuse aussi une chaîne vide."
    reponse: faux
    explication: "Il refuse seulement `null` ; `@NotBlank` refuse le vide."
    phrase: "Il refuse `null` mais accepte une chaîne vide ; `@NotBlank` refuse le vide."
  - affirmation: "`@NotNull` seul ne vérifie rien sans `@Valid`."
    reponse: vrai
    explication: "Il faut déclencher la validation."
    phrase: "`@NotNull` ne vérifie rien tant que la validation n'est pas déclenchée."
---

## Définition

**@NotNull** est une contrainte de validation : le champ doit être **fourni**. Elle ne s'applique que si la validation est déclenchée, par exemple avec `@Valid`. Elle accepte une chaîne vide : pour la refuser, on utilise `@NotBlank`.

## Analogie

La case « signature obligatoire » d'un formulaire : vide, il est renvoyé.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"pages": 412}

HTTP/1.1 400 Bad Request
Content-Type: application/json

{"champ": "titre", "message": "ne doit pas être nul"}
```

## Pièges courants

- Poser `@NotNull` sur un champ sans `@Valid` sur le paramètre : rien n'est vérifié.
- Croire que `@NotNull` refuse `""`.

## À retenir

- `@NotNull` ne vérifie rien tant que la validation n'est pas déclenchée.
- Il refuse `null` mais accepte une chaîne vide ; `@NotBlank` refuse le vide.
