---
mot: TENANT
titre: Tenant Azure
niveau: 2
voir_aussi: [IAM, CLOUD, LANDINGZONE]
docs:
  - titre: "Microsoft Learn – Qu'est-ce que Microsoft Entra ?"
    url: https://learn.microsoft.com/en-us/entra/fundamentals/whatis
defis:
  - affirmation: "Un tenant et un abonnement Azure sont la même chose."
    reponse: faux
    explication: "Le tenant gère les identités ; l'abonnement porte les ressources et la facture."
    phrase: "Confondre tenant et abonnement : l'un gère les identités, l'autre les ressources et la facture."
  - affirmation: "Un même tenant peut être associé à plusieurs abonnements."
    reponse: vrai
    explication: "Tous partagent alors les mêmes utilisateurs."
    phrase: "Un tenant peut servir plusieurs abonnements."
---

## Définition

Un **tenant** est l'**instance d'annuaire Microsoft Entra ID d'une organisation**. Il contient ses utilisateurs, groupes et applications, et sert à les authentifier.

## Analogie

Un immeuble d'entreprise avec son propre registre des badges ; les bureaux loués sont les abonnements.

## En pratique

```bash
az login --tenant contoso.onmicrosoft.com   # choisir l'annuaire
az account show --query tenantId
az account list --output table              # abonnements
```

## Pièges courants

- Confondre tenant et abonnement : l'un gère les identités, l'autre les ressources et la facture.
- Déployer dans le mauvais annuaire quand on a accès à plusieurs : vérifier `az account show`.

## À retenir

- Un tenant peut servir plusieurs abonnements.
- Identifié par un GUID ou un domaine.
