---
mot: DTO
titre: DTO (Data Transfer Object)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation DTO (Data Transfer Object)
  url: https://martinfowler.com/eaaCatalog/dataTransferObject.html
defis:
- affirmation: Un DTO permet de ne transmettre que les champs utiles.
  reponse: vrai
  explication: Un DTO expose seulement le nécessaire.
  phrase: Un DTO expose seulement le nécessaire.
- affirmation: Renvoyer l'entité interne au client est sans risque pour ses champs sensibles.
  reponse: faux
  explication: Des champs sensibles peuvent fuiter.
  phrase: 'Renvoyer l''entité directement au client : des champs sensibles peuvent fuiter.'
---

## Définition

Objet qui **transporte des données entre deux couches ou deux systèmes**. Il évite d'exposer le modèle interne.

## Analogie

Le bulletin qu'on remet à l'élève : quelques informations choisies, pas tout le dossier.

## En Java

```java
class Utilisateur { String nom; String motDePasse; }
record UtilisateurDto(String nom) {} // sans le mot de passe
class Mapper {
    UtilisateurDto versDto(Utilisateur u) { return new UtilisateurDto(u.nom); }
}
```

## Pièges courants

- Renvoyer l'entité directement au client : des champs sensibles peuvent fuiter.
- Y placer des règles métier : il ne fait que porter des données.

## À retenir

- Un DTO expose seulement le nécessaire.
- Un record Java s'y prête bien.
