---
mot: ENTITY
titre: "Entité JPA"
niveau: 3
voir_aussi: [CLASS, DATABASE, MAPPING]
docs:
  - titre: "Jakarta Persistence"
    url: https://jakarta.ee/specifications/persistence/
defis:
  - affirmation: "Une entité JPA doit avoir un identifiant."
    reponse: vrai
    explication: "Déclaré avec `@Id`."
    phrase: "Oublier `@Id` ou le constructeur sans argument."
  - affirmation: "Relire une entité dans le même contexte interroge toujours la base."
    reponse: faux
    explication: "Le cache peut répondre."
    phrase: "Relire dans le même contexte et croire avoir vérifié la base : l'objet vient du cache."
---

## Définition

Une **entité** est **un objet persistant identifié par une clé**, marqué `@Entity` en JPA. On la teste contre une base pour vérifier le mapping.

## Analogie

Un dossier avec son numéro : le contenu change, le numéro reste.

## En pratique

```text
@Entity
class Client {
    @Id @GeneratedValue
    private Long id;          // identité de l'entité
    private String nom;

    protected Client() { }    // exigé par JPA
    Client(String nom) { this.nom = nom; }
}
```

## Pièges courants

- Oublier `@Id` ou le constructeur sans argument.
- Relire dans le même contexte et croire avoir vérifié la base : l'objet vient du cache.

## À retenir

- Une entité a une identité.
- Vider le contexte avant de relire en test.
