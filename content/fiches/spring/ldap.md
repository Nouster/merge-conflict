---
mot: LDAP
titre: "LDAP"
niveau: 2
voir_aussi: ["IDP", "LOOKUP"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "LDAP est un protocole d'annuaire organisé de façon hiérarchique."
    reponse: vrai
    explication: "Les entrées sont rangées comme dans un arbre."
    phrase: "Un annuaire centralise les comptes de l'entreprise."
  - affirmation: "LDAP est un moteur de base de données SQL."
    reponse: faux
    explication: "C'est un protocole d'annuaire, organisé en arbre."
    phrase: "LDAP n'est pas une base SQL classique, il est organisé en arbre."
---

## Définition

Protocole d'**annuaire** qui organise les utilisateurs et les groupes de façon **hiérarchique** et permet de les interroger.

## Analogie

Comme l'annuaire téléphonique d'un bâtiment, classé par service puis par nom.

## En pratique

```properties
spring.ldap.urls=ldap://annuaire.example.com:389 # serveur d'annuaire
```

## Pièges courants

- LDAP n'est pas une base SQL classique, il est organisé en arbre.
- Le port 389 transmet en clair sans STARTTLS ni LDAPS.

## À retenir

- Un annuaire centralise les comptes de l'entreprise.
- Spring Security peut vérifier un login via LDAP.
