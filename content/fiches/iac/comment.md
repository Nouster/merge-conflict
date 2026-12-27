---
mot: COMMENT
titre: "Comment (commentaire)"
niveau: 1
voir_aussi: [PLAYBOOK, FORMAT, JINJA]
docs:
  - titre: Documentation d'Ansible – Syntaxe YAML
    url: https://docs.ansible.com/ansible/latest/reference_appendices/YAMLSyntax.html
defis:
  - affirmation: "En YAML, un `#` collé à un mot démarre toujours un commentaire."
    reponse: faux
    explication: "Sans espace devant, il fait partie de la valeur."
    phrase: "Coller le `#` à la valeur : il en fait alors partie."
  - affirmation: "Un commentaire YAML n'a aucun effet sur l'exécution."
    reponse: vrai
    explication: "Il est ignoré à la lecture du fichier."
    phrase: "Ignoré à la lecture : il sert aux humains."
---

## Définition

Un **comment** est un **texte ignoré** par le programme, introduit par `#` en YAML. Il explique le pourquoi à la personne qui relit.

## Analogie

Un post-it sur un dossier : utile au lecteur, sans effet sur le contenu.

## En pratique

```yaml
# port interne, voir le pare-feu
port: 8080      # commentaire en fin de ligne
ancre: page#haut  # ici le premier # fait partie de la valeur
```

## Pièges courants

- Coller le `#` à la valeur : il en fait alors partie.
- Paraphraser le code au lieu d'expliquer la raison.

## À retenir

- `#` précédé d'une espace.
- Ignoré à la lecture : il sert aux humains.
