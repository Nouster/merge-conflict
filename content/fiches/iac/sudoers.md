---
mot: SUDOERS
titre: "sudoers"
niveau: 3
voir_aussi: [BECOME, VALIDATE, LINEINFILE]
docs:
  - titre: "Sudo – Manuel sudoers"
    url: https://www.sudo.ws/docs/man/sudoers.man/
defis:
  - affirmation: "On peut modifier `/etc/sudoers` sans risque avec n'importe quel éditeur."
    reponse: faux
    explication: "Une faute de syntaxe peut bloquer sudo ; visudo la détecte."
    phrase: "L'éditer sans visudo : une faute peut bloquer sudo."
  - affirmation: "Le fichier sudoers définit qui peut élever ses droits."
    reponse: vrai
    explication: "sudo le consulte avant d'autoriser une commande."
    phrase: "sudoers dit qui peut utiliser sudo, et comment."
---

## Définition

Le fichier **sudoers** dit **qui peut élever ses droits** avec `sudo`, sur quelles commandes, et avec ou sans mot de passe. Il est au cœur de `become`.

## Analogie

Le registre du gardien : qui a le droit d'entrer dans quelle salle.

## En pratique

```yaml
- ansible.builtin.copy:
    dest: /etc/sudoers.d/deploy
    content: "deploy ALL=(ALL) NOPASSWD: ALL\n"
    mode: "0440"
    validate: visudo -cf %s  # refusé si la syntaxe est fausse
```

## Pièges courants

- L'éditer sans visudo : une faute peut bloquer sudo.
- Donner `NOPASSWD: ALL` à la légère : le compte devient quasiment root.

## À retenir

- sudoers dit qui peut utiliser sudo, et comment.
- Les fichiers de `/etc/sudoers.d/` évitent de toucher au fichier principal.
