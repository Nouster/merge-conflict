---
mot: YAML
titre: "YAML"
niveau: 1
voir_aussi: [INI, PLAYBOOK, INVENTAIRE]
docs:
  - titre: "Documentation d'Ansible – Syntaxe YAML"
    url: https://docs.ansible.com/ansible/latest/reference_appendices/YAMLSyntax.html
defis:
  - affirmation: "On peut indenter un fichier YAML avec des tabulations."
    reponse: faux
    explication: "Les tabulations sont interdites pour l'indentation."
    phrase: "Indenter avec des tabulations : YAML n'accepte que des espaces."
  - affirmation: "En YAML, l'indentation définit la structure."
    reponse: vrai
    explication: "Le décalage indique ce qui appartient à quoi."
    phrase: "En YAML, l'indentation fait la structure."
---

## Définition

**YAML** est un **format texte lisible** pour des données : clés, valeurs et listes. **L'indentation** y donne la structure.

## Analogie

Un sommaire : le retrait montre ce qui dépend de quoi.

## En pratique

```yaml
- hosts: web
  tasks:              # indentation = structure
    - ansible.builtin.ping:
```

## Pièges courants

- Indenter avec des tabulations : YAML n'accepte que des espaces.
- Oublier les guillemets autour d'une valeur qui commence par `{{`.

## À retenir

- En YAML, l'indentation fait la structure.
- Playbooks et inventaires peuvent s'écrire en YAML.
