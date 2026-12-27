---
mot: SCALAR
titre: Scalaire YAML
niveau: 2
voir_aussi: [PLAYBOOK, YAML, INVENTAIRE]
docs:
  - titre: "Documentation d'Ansible – Syntaxe YAML"
    url: https://docs.ansible.com/ansible/latest/reference_appendices/YAMLSyntax.html
defis:
  - affirmation: "En YAML, `version: 1.10` conserve forcément le texte `1.10`."
    reponse: faux
    explication: "Sans guillemets, c'est un nombre : il devient 1.1."
    phrase: "Écrire un numéro de version sans guillemets : `1.10` devient le nombre 1.1."
  - affirmation: "Une chaîne, un nombre et un booléen sont des scalaires."
    reponse: vrai
    explication: "Ce sont des valeurs simples, sans éléments à l'intérieur."
    phrase: "Un scalaire est une valeur simple : texte, nombre, booléen ou nul."
---

## Définition

Un **scalaire** est une **valeur simple** d'un document YAML, par opposition aux listes et aux dictionnaires. YAML devine son type d'après son écriture.

## Analogie

Une case d'un formulaire : une seule valeur, pas un tableau.

## En pratique

```yaml
nom: web            # scalaire texte
port: 80            # scalaire nombre
actif: true         # scalaire booléen
version: "1.10"     # guillemets : reste du texte
paquets:            # liste, pas un scalaire
  - nginx
```

## Pièges courants

- Écrire un numéro de version sans guillemets : `1.10` devient le nombre 1.1.
- Commencer une valeur par `{{` sans guillemets : YAML y voit un dictionnaire.

## À retenir

- Un scalaire est une valeur simple : texte, nombre, booléen ou nul.
- Des guillemets forcent le type texte.
