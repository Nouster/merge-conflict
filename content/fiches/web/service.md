---
mot: SERVICE
titre: "Service"
niveau: 2
voir_aussi: [ENTITY, INJECT]
docs:
  - titre: "Spring Framework"
    url: https://spring.io/projects/spring-framework
defis:
  - affirmation: "Mettre la logique métier dans le contrôleur la rend difficile à réutiliser."
    reponse: vrai
    explication: "Une logique enfermée dans une route ne peut pas être appelée depuis un test ou un autre point d'entrée."
    phrase: "Mettre la logique métier dans le contrôleur la rend impossible à réutiliser."
  - affirmation: "Un service Spring est un microservice déployé séparément."
    reponse: faux
    explication: "Ici, le mot désigne une classe Java du même programme, pas un déploiement."
    phrase: "Un service n'est pas un microservice : le mot désigne ici une classe, pas un déploiement."
---

## Définition

Un **service** contient la logique métier d'une application ; il est appelé par le contrôleur, et non directement par le client HTTP.

## Analogie

Le cuisinier en cuisine : le serveur prend la commande, mais c'est lui qui prépare le plat.

## En pratique

```text
@Service
class CommandeService {
    Commande passer(Panier panier) { return new Commande(panier); }
}
```

## Pièges courants

- Mettre la logique métier dans le contrôleur la rend impossible à réutiliser.
- Un service n'est pas un microservice : le mot désigne ici une classe, pas un déploiement.

## À retenir

- Service = logique métier, indépendante de HTTP.
- Le contrôleur reçoit, le service décide.
