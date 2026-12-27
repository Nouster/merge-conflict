---
mot: QUERY
titre: Requête (query)
niveau: 2
voir_aussi: [SQLI, PARAM, NOSQL]
docs:
  - titre: OWASP – Query Parameterization
    url: https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html
defis:
  - affirmation: "Échapper les apostrophes à la main vaut une requête paramétrée."
    reponse: faux
    explication: "C'est fragile et incomplet."
    phrase: "On paramètre la requête."
  - affirmation: "Une requête construite par concaténation peut être injectée."
    reponse: vrai
    explication: "La saisie devient une partie de la commande."
    phrase: "La concaténation mêle code et données."
---

## Définition

Une **query** est une **demande adressée à un système de données**. Si le texte de la demande est fabriqué avec une saisie, celle-ci peut en changer le sens : c'est l'injection.

## Analogie

Dicter une commande au serveur en laissant le client finir la phrase à sa guise.

## En pratique

```text
PREPARE cherche AS
  SELECT nom FROM users WHERE email = $1;
EXECUTE cherche('alice@example.com');
```

## Pièges courants

- Se croire protégé parce qu'on utilise un ORM, tout en concaténant du JPQL.
- Renvoyer les erreurs de la base au client.

## À retenir

- On paramètre la requête.
- La concaténation mêle code et données.
- La structure de la requête est fixe.
- Les valeurs passent en paramètres.
