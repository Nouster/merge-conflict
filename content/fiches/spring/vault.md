---
mot: VAULT
titre: "Vault (secrets)"
niveau: 3
voir_aussi: ["REDIS", "GATEWAY"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Un secret ne doit pas être écrit en clair dans le dépôt Git."
    reponse: vrai
    explication: "Un dépôt partagé expose le secret à tous ceux qui y accèdent."
    phrase: "Les secrets ne vont pas dans Git"
  - affirmation: "Mettre un mot de passe dans application.yml est sans risque."
    reponse: faux
    explication: "Le fichier est versionné et lisible."
    phrase: "Garder les secrets dans `application.yml` : Vault sert justement à les en sortir."
---

## Définition

Coffre-fort qui stocke les **secrets** (mots de passe, jetons) et les distribue aux applications.

## Analogie

Comme un coffre de banque : on n'y range pas ses clés dans le tiroir.

## En pratique

```yaml
spring:
  cloud:
    vault:
      uri: https://localhost:8200 # adresse du coffre
```

## Pièges courants

- Garder les secrets dans `application.yml` : Vault sert justement à les en sortir.
- Écrire le jeton de Vault dans le code : tous les secrets sont alors exposés.

## À retenir

- Les secrets ne vont pas dans Git
- L'appli lit le secret au démarrage
