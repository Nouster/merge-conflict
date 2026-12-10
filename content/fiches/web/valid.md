---
mot: VALID
titre: "@Valid"
niveau: 2
voir_aussi: [NOTNULL, BADREQUEST, REQUESTBODY]
docs:
  - titre: Spring – Validation
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html
defis:
  - affirmation: "`@Valid` vérifie seulement le premier champ en erreur."
    reponse: faux
    explication: "Il les vérifie tous."
    phrase: "`@Valid` collecte toutes les erreurs, pas seulement la première."
  - affirmation: "Sans `@Valid`, les contraintes d'un objet reçu sont ignorées."
    reponse: vrai
    explication: "Spring ne les déclenche pas seul."
    phrase: "Sans `@Valid`, les contraintes sont ignorées."
---

## Définition

**@Valid**, posé sur un paramètre comme `@RequestBody`, **déclenche** la vérification des contraintes (`@NotNull`, `@Size`…). Si une contrainte échoue, Spring répond **400** sans appeler le code métier. Toutes les erreurs sont collectées, pas seulement la première.

## Analogie

Le contrôle technique : on vérifie tous les points, puis on donne la liste des défauts.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"titre": "", "pages": -3}

HTTP/1.1 400 Bad Request
```

## Pièges courants

- Annoter les champs mais oublier `@Valid` sur le paramètre.
- Renvoyer un 500 au lieu d'un 400 quand la validation échoue.

## À retenir

- Sans `@Valid`, les contraintes sont ignorées.
- `@Valid` collecte toutes les erreurs, pas seulement la première.
