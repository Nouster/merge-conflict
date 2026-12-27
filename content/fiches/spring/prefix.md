---
mot: PREFIX
titre: "Préfixe"
niveau: 1
voir_aussi: ["KEY", "ROOT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "app.nom et app.version partagent le préfixe app."
    reponse: vrai
    explication: "Ils commencent par le même début."
    phrase: "Regroupe des clés"
  - affirmation: "Le préfixe est la valeur de la propriété."
    reponse: faux
    explication: "C'est la partie gauche, la clé, pas la valeur."
    phrase: "Le préfixe est la valeur de la propriété."
---

## Définition

Un **préfixe** est le début commun de plusieurs propriétés, comme `app.` pour `app.nom` et `app.version`.

## Analogie

Comme le nom de famille commun à tous les membres d'une même famille.

## En pratique

```yaml
app:
  nom: demo # clé app.nom, préfixe app
  version: 1.0
```

## Pièges courants

- Le préfixe est la valeur de la propriété.
- Le préfixe rend les clés plus longues sans rien regrouper.

## À retenir

- Regroupe des clés
- Sert à @ConfigurationProperties
