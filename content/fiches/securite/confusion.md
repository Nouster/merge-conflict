---
mot: CONFUSION
titre: Confusion de dépendances
niveau: 3
voir_aussi: [TYPOSQUAT, MIROIR, EPINGLER]
docs:
  - titre: Alex Birsan – Dependency Confusion
    url: https://medium.com/@alex.birsan/dependency-confusion-4a5d60fec610
defis:
  - affirmation: "Un paquet interne ne peut pas être remplacé par un paquet public."
    reponse: faux
    explication: "Si le nom est libre en public, si."
    phrase: "Un paquet public au même nom peut remplacer un paquet interne."
  - affirmation: "Réserver ses noms internes sous un espace dédié bloque la confusion."
    reponse: vrai
    explication: "`@entreprise/…`."
    phrase: "Un espace de noms réservé bloque la confusion."
---

## Définition

La **confusion de dépendances** exploite un gestionnaire qui cherche un paquet dans le registre **public** et le registre **interne** : l'attaquant publie en public un paquet au **même nom** qu'un paquet interne, avec une version plus haute. Le gestionnaire choisit la sienne. La parade : un espace de noms réservé et un registre unique configuré.

## Analogie

Un livreur qui apporte le colis d'un inconnu parce qu'il porte le même nom que toi, avec un numéro plus récent.

## En pratique

```bash
# .npmrc : les paquets @entreprise viennent uniquement du registre interne
echo "@entreprise:registry=https://npm.entreprise.fr/" >> .npmrc
```

## Pièges courants

- Donner à un paquet interne un nom libre sur le registre public.
- Configurer plusieurs registres sans règle de priorité.

## À retenir

- Un paquet public au même nom peut remplacer un paquet interne.
- Un espace de noms réservé bloque la confusion.
