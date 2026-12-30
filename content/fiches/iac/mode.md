---
mot: MODE
titre: "Le paramètre mode"
niveau: 1
voir_aussi: [COPY, FICHIER, BECOME]
docs:
  - titre: "Ansible – Module copy"
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/copy_module.html
defis:
  - affirmation: "`mode: 644` sans guillemets équivaut à `mode: \"0644\"`."
    reponse: faux
    explication: "644 est lu comme un nombre décimal : les droits obtenus sont faux."
    phrase: "Écrire `mode: 644` : sans guillemets ni zéro, les droits sont inattendus."
  - affirmation: "`mode: \"0644\"` laisse le propriétaire lire et écrire."
    reponse: vrai
    explication: "6 pour le propriétaire, 4 pour le groupe et les autres."
    phrase: "`mode` fixe les permissions."
---

## Définition

Le paramètre **mode** fixe les **permissions** d'un fichier géré par Ansible. Il évite de dépendre des réglages de la machine.

## Analogie

La serrure d'un casier : qui peut l'ouvrir et qui peut seulement regarder.

## En pratique

```yaml
- ansible.builtin.copy:
    src: app.conf
    dest: /etc/app.conf
    mode: "0644" # entre guillemets
```

## Pièges courants

- Écrire `mode: 644` : sans guillemets ni zéro, les droits sont inattendus.
- Mettre `0777` pour « que ça marche ».

## À retenir

- `mode` fixe les permissions.
- Accorder le strict nécessaire.
