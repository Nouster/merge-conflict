---
mot: CONCATENER
titre: Concaténer une requête
niveau: 2
voir_aussi: [PLACEHOLDER, SQLI, ASSAINIR]
docs:
  - titre: OWASP – SQL Injection Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Un ORM empêche toujours l'injection, même avec des requêtes concaténées."
    reponse: faux
    explication: "Une requête écrite à la main reste vulnérable."
    phrase: "Un ORM ne protège pas une requête qu'on assemble soi-même."
  - affirmation: "Concaténer une saisie dans du SQL ouvre la porte à l'injection."
    reponse: vrai
    explication: "La saisie devient du code."
    phrase: "Concaténer une saisie dans du SQL la transforme en code."
---

## Définition

**Concaténer**, c'est coller une saisie dans le texte d'une requête : `"... WHERE nom = '" + nom + "'"`. La saisie devient alors du **code** : c'est la cause de presque toutes les injections. On remplace la concaténation par une requête **préparée**.

## Analogie

Recopier mot à mot dans une lettre officielle ce que dicte un inconnu au téléphone.

## En Java

```java
class Exemple {
    static String requete(String nom) {
        return "SELECT * FROM clients WHERE nom = '" + nom + "'";   // concaténation : vulnérable
    }
}
```

## Pièges courants

- Croire qu'un ORM protège une requête écrite à la main par concaténation.
- Concaténer « juste pour un champ numérique ».

## À retenir

- Concaténer une saisie dans du SQL la transforme en code.
- Un ORM ne protège pas une requête qu'on assemble soi-même.
