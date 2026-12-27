---
mot: FLAG
titre: "Feature flag"
niveau: 2
voir_aussi: ["STUB", "SALT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un feature flag permet d'activer une fonctionnalité sans redéployer."
    reponse: vrai
    explication: "La valeur est changée dans la configuration."
    phrase: "Un flag se lit depuis la configuration ou un service dédié."
  - affirmation: "Un feature flag est un mécanisme de chiffrement."
    reponse: faux
    explication: "Il sert à activer ou désactiver une fonctionnalité."
    phrase: "Un flag oublié devient une dette : il faut le retirer après usage."
---

## Définition

Interrupteur de **configuration** qui active ou désactive une fonctionnalité **sans redéployer** le code.

## Analogie

Comme un interrupteur d'éclairage : on allume sans reconstruire la pièce.

## En pratique

```yaml
app:
  nouvelle-recherche: false # interrupteur désactivé en production
```

## Pièges courants

- Un flag oublié devient une dette : il faut le retirer après usage.
- Un flag n'est pas un contrôle de sécurité.

## À retenir

- Un flag se lit depuis la configuration ou un service dédié.
- Déployer désactivé, puis activer progressivement.
