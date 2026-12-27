---
mot: DNSSEC
titre: "DNSSEC"
niveau: 3
voir_aussi: [KMS, CLOUD]
docs:
  - titre: "Route 53 – Configurer DNSSEC"
    url: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html
defis:
  - affirmation: "DNSSEC chiffre les requêtes DNS."
    reponse: faux
    explication: "Il signe les réponses sans les chiffrer."
    phrase: "Confondre signature et chiffrement : les noms demandés restent visibles."
  - affirmation: "Un résolveur validant rejette une réponse dont la signature est fausse."
    reponse: vrai
    explication: "La chaîne de confiance est vérifiée."
    phrase: "Signature fausse, réponse rejetée."
---

## Définition

**DNSSEC** ajoute une **signature aux réponses DNS**, pour vérifier qu'elles viennent bien de la zone et n'ont pas été modifiées.

## Analogie

Un sceau de cire : la lettre reste lisible, mais on voit si elle est authentique.

## En pratique

```bash
dig +dnssec example.com # affiche les signatures RRSIG
dig DS example.com      # lien avec la zone parente
```

## Pièges courants

- Confondre signature et chiffrement : les noms demandés restent visibles.
- Retirer les clés trop vite : le domaine devient injoignable.

## À retenir

- Signature fausse, réponse rejetée.
- Chaîne de confiance depuis la racine.
