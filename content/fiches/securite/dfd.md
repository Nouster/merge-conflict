---
mot: DFD
titre: "DFD (diagramme de flux de données)"
niveau: 3
voir_aussi: [STRIDE, BOUNDARY, SURFACE, ASSET]
docs:
  - titre: "OWASP – Threat Modeling"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
defis:
  - affirmation: "Un DFD décrit les classes et leurs héritages."
    reponse: faux
    explication: "Il décrit les flux de données."
    phrase: "Un DFD montre où circulent les données."
  - affirmation: "On dessine les frontières de confiance sur un DFD."
    reponse: vrai
    explication: "Elles montrent où contrôler."
    phrase: "Le DFD fait apparaître les frontières de confiance."
---

## Définition

Un **DFD** (*Data Flow Diagram*) montre **comment les données circulent** entre utilisateurs, processus et stockages. C'est le **support habituel de la modélisation des menaces**.

## Analogie

Le plan des canalisations d'une maison : pour chercher les fuites, il faut savoir où passe l'eau.

## En pratique

```yaml
flux:
  - de: navigateur
    vers: api
    donnees: identifiants
    traverse_frontiere: true
  - de: api
    vers: base
    donnees: profil
    traverse_frontiere: false
```

## Pièges courants

- Dessiner trop de détails et ne plus rien voir.
- Ne jamais mettre le schéma à jour.

## À retenir

- Un DFD montre où circulent les données.
- Le DFD fait apparaître les frontières de confiance.
- Acteurs, processus, stockages, flux.
