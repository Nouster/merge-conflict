---
mot: NOSQL
titre: Injection NoSQL
niveau: 2
voir_aussi: [SQLI, ASSAINIR, ALLOWLIST]
docs:
  - titre: OWASP – Testing for NoSQL Injection
    url: https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/05.6-Testing_for_NoSQL_Injection
defis:
  - affirmation: "Les bases NoSQL ne connaissent pas d'injection."
    reponse: faux
    explication: "Leurs opérateurs s'injectent aussi."
    phrase: "Les opérateurs NoSQL comme `$ne` s'injectent aussi."
  - affirmation: "Vérifier que la saisie est bien un texte bloque l'injection `$ne`."
    reponse: vrai
    explication: "Pas un objet."
    phrase: "Vérifier le type de chaque champ bloque cette attaque."
---

## Définition

Les bases de documents comme MongoDB ont aussi leurs **injections**. Si l'appli passe tel quel un objet JSON reçu, l'attaquant peut envoyer un **opérateur** comme `{"$ne": null}` (« différent de rien ») à la place d'un mot de passe : la condition est toujours vraie. La parade : vérifier le **type** de chaque champ.

## Analogie

Un vigile qui demande « ton badge » et accepte « n'importe quel badge sauf aucun ».

## En pratique

```json
{ "login": "admin", "motDePasse": { "$ne": null } }
```

## Pièges courants

- Passer le corps JSON reçu directement dans le filtre de la requête.
- Croire qu'une base sans SQL est à l'abri des injections.

## À retenir

- Les opérateurs NoSQL comme `$ne` s'injectent aussi.
- Vérifier le type de chaque champ bloque cette attaque.
