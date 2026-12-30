---
mot: PROFILE
titre: Profil
niveau: 2
voir_aussi: [CONFIG, ENV, MAVEN]
docs:
  - titre: Spring Boot – Profiles
    url: https://docs.spring.io/spring-boot/reference/features/profiles.html
defis:
  - affirmation: "Un profil s'active par son nom."
    reponse: vrai
    explication: "On le désigne par une annotation ou une propriété."
    phrase: "Un profil s'active par son nom."
  - affirmation: "Le fichier d'un profil est lu même si ce profil est inactif."
    reponse: faux
    explication: "Sans activation, il est ignoré."
    phrase: "Oublier d'activer le profil : le fichier dédié n'est pas lu."
---

## Définition

Un **profil** est un **ensemble nommé de réglages ou de composants, activé selon le contexte**. Les tests peuvent ainsi utiliser une autre base ou des services simulés sans modifier le code.

## Analogie

Le mode avion d'un téléphone : un seul interrupteur change tout un lot de réglages.

## En pratique

```properties
# application-test.properties, chargé si le profil test est actif
spring.datasource.url=jdbc:h2:mem:essai
app.paiement.simule=true
```

## Pièges courants

- Oublier d'activer le profil : le fichier dédié n'est pas lu.
- Multiplier les profils au point que les tests ne ressemblent plus à la production.

## À retenir

- Un profil s'active par son nom.
- En test Spring : `@ActiveProfiles`.
