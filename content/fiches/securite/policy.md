---
mot: POLICY
titre: Politique d'accès
niveau: 2
voir_aussi: [IAM, RBAC, ABAC]
docs:
  - titre: OWASP – Authorization
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Disperser les règles d'accès dans chaque écran facilite leur contrôle."
    reponse: faux
    explication: "Elles divergent et s'oublient."
    phrase: "Des règles centralisées se vérifient mieux."
  - affirmation: "En l'absence de règle qui autorise, il faut refuser."
    reponse: vrai
    explication: "C'est le refus par défaut."
    phrase: "Une politique refuse par défaut."
---

## Définition

Une **policy** est un **ensemble de règles qui décide qui peut faire quoi**, sur quoi et à quelles conditions. La séparer du code facilite la relecture et l'audit.

## Analogie

Le règlement intérieur, distinct du gardien qui le fait respecter.

## En pratique

```yaml
regles:
  - effet: allow
    role: comptable
    actions: [lire]
    ressource: "facture:*"
defaut: deny
```

## Pièges courants

- Écrire des règles à base de jokers trop larges.
- Ne les appliquer que dans l'interface.

## À retenir

- Des règles centralisées se vérifient mieux.
- Une politique refuse par défaut.
- La politique décide, l'application l'impose côté serveur.
- Refus par défaut.
