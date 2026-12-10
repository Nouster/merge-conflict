---
mot: VECTEUR
titre: Vecteur d'attaque
niveau: 3
voir_aussi: [SURFACE, KILLCHAIN, CVE]
docs:
  - titre: FIRST – CVSS v4.0
    url: https://www.first.org/cvss/v4.0/specification-document
defis:
  - affirmation: "Le vecteur d'attaque est le but de l'attaquant."
    reponse: faux
    explication: "C'est le chemin qu'il emprunte."
    phrase: "Le vecteur est le chemin emprunté par l'attaque."
  - affirmation: "Le score CVSS note si une faille s'attaque par le réseau ou en local."
    reponse: vrai
    explication: "Le critère « Attack Vector »."
    phrase: "Le CVSS note si une faille s'attaque par le réseau ou en local."
---

## Définition

Le **vecteur d'attaque** est le **chemin** par lequel la menace atteint sa cible : un e-mail piégé, une API publique, une clé USB, un fournisseur. Le score **CVSS** d'une faille le note : par le réseau, en local, ou avec un accès physique.

## Analogie

La porte d'entrée, la fenêtre ou la cheminée : par où le voleur passe.

## En pratique

```bash
# Le vecteur se lit dans le score CVSS d'une faille : AV:N = par le réseau
echo "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H" | tr '/' '\n' | grep "^AV"
```

## Pièges courants

- Confondre le vecteur (le chemin) et l'impact (les dégâts).
- Ignorer les vecteurs humains (e-mail, téléphone) dans l'analyse.

## À retenir

- Le vecteur est le chemin emprunté par l'attaque.
- Le CVSS note si une faille s'attaque par le réseau ou en local.
