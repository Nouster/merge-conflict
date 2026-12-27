---
mot: VENDOR
titre: "Vendor (éditeur, fournisseur)"
niveau: 3
voir_aussi: [SBOM, CVE, DEPENDABOT, PROVENANCE]
docs:
  - titre: "OWASP – Vulnerable Dependency Management"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
defis:
  - affirmation: "Le correctif d'un produit acheté est toujours écrit par votre équipe."
    reponse: faux
    explication: "C'est en général l'éditeur qui le publie."
    phrase: "Le vendor publie les correctifs de son produit."
  - affirmation: "Un fournisseur compromis peut exposer ses clients."
    reponse: vrai
    explication: "Son code ou ses accès entrent chez eux."
    phrase: "La sécurité d'un fournisseur fait partie de la vôtre."
---

## Définition

Le **vendor** est l'**éditeur ou fournisseur** d'un produit, d'une bibliothèque ou d'un service. Vous dépendez de lui pour les **correctifs et les alertes**. En code, *vendoring* désigne aussi la copie d'une dépendance dans son propre dépôt.

## Analogie

Le fabricant d'une voiture : c'est lui qui lance le rappel quand une pièce est défectueuse.

## En pratique

```bash
npm view lodash maintainers          # qui publie ce paquet ?
go mod vendor                        # copie les dépendances dans ./vendor
npm audit --omit=dev                 # failles connues chez les fournisseurs
```

## Pièges courants

- Croire que le fournisseur prend en charge toute la sécurité : la configuration reste souvent à votre charge.
- Copier du code tiers puis ne plus jamais le mettre à jour.

## À retenir

- Le vendor publie les correctifs de son produit.
- La sécurité d'un fournisseur fait partie de la vôtre.
- Vendor = éditeur ou fournisseur.
