---
mot: FOLDED
titre: "Style folded (YAML)"
niveau: 3
voir_aussi: [TILDE, PLAYBOOK]
docs:
  - titre: "Ansible – Syntaxe YAML"
    url: https://docs.ansible.com/ansible/latest/reference_appendices/YAMLSyntax.html
defis:
  - affirmation: "Le style `>` garde tous les retours à la ligne."
    reponse: faux
    explication: "Il les replie en espaces ; c'est `|` qui les garde."
    phrase: "Confondre `>` et `|` : le script tient soudain sur une ligne."
  - affirmation: "Avec `>`, une ligne vide reste un saut de ligne."
    reponse: vrai
    explication: "Elle sépare deux paragraphes."
    phrase: "Une ligne vide garde la coupure."
---

## Définition

Le style **folded** (`>`) **replie les lignes** d'un texte YAML en une seule : pratique pour écrire une longue phrase sur plusieurs lignes.

## Analogie

Un traitement de texte qui recolle les lignes d'un même paragraphe.

## En pratique

```yaml
message: > # lignes repliées en une
  Le déploiement est
  terminé.
script: | # lignes conservées
  echo un
  echo deux
```

## Pièges courants

- Confondre `>` et `|` : le script tient soudain sur une ligne.
- Oublier le retour à la ligne final, que `>-` supprime.

## À retenir

- Une ligne vide garde la coupure.
- `|` conserve.
