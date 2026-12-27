---
mot: NETWORK
titre: "Réseau"
niveau: 1
voir_aussi: [FIREWALL, PORT, WIFI]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Tout appareil du réseau interne est digne de confiance."
    reponse: faux
    explication: "Il peut être infecté."
    phrase: "Segmenter un réseau limite la propagation."
  - affirmation: "Séparer les zones freine un attaquant."
    reponse: vrai
    explication: "Il doit franchir des filtres."
    phrase: "Être sur le réseau interne ne prouve pas qu'on est fiable."
---

## Définition

Un **network** (réseau) relie des **machines qui échangent des données**. Le découper en zones limite la propagation d'une attaque.

## Analogie

Des pièces d'un bâtiment reliées par des couloirs, avec des portes coupe-feu.

## En pratique

```bash
# Voir ses interfaces et adresses réseau
ip -brief address
```

## Pièges courants

- Mettre postes, serveurs et objets connectés sur le même réseau.
- Faire confiance à tout ce qui est « à l'intérieur ».

## À retenir

- Segmenter un réseau limite la propagation.
- Être sur le réseau interne ne prouve pas qu'on est fiable.
