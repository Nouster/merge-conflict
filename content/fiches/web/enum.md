---
mot: ENUM
titre: Énumération
niveau: 2
voir_aussi: [MODEL, DEFAULT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Enumerated
defis:
  - reponse: vrai
    affirmation: "Une énumération restreint un champ à une liste fermée de valeurs."
    explication: "Seules les valeurs listées sont acceptées."
    phrase: "Une énumération restreint un champ à une liste fermée de valeurs."
  - reponse: faux
    affirmation: "Une énumération accepte n'importe quelle chaîne de caractères."
    explication: "Une valeur absente de la liste enum est rejetée, même si elle est une chaîne."
    phrase: "Une valeur absente de la liste enum est rejetée, même si elle est une chaîne."
---

## Définition

Une **énumération** est une liste fermée de valeurs autorisées pour un champ. Dans OpenAPI, le mot-clé enum restreint un champ à ces valeurs.

## Analogie

C'est le menu déroulant d'un formulaire : on choisit parmi les options, pas une valeur libre.

## En pratique

```yaml
type: string
enum:
  - en_attente
  - payee
  - annulee
```

## Pièges courants

- Une valeur absente de la liste enum est rejetée, même si elle est une chaîne.
- En Java, une énumération est une classe à part entière, pas un simple entier.

## À retenir

- Une énumération restreint un champ à une liste fermée de valeurs.
- Dans OpenAPI, le mot-clé enum porte cette liste.
