---
mot: SUDO
titre: sudo
niveau: 1
voir_aussi: [BECOME, SSH, ADMIN]
docs:
  - titre: Manuel de sudo
    url: https://www.sudo.ws/docs/man/sudo.man/
defis:
  - affirmation: "become ne peut utiliser que sudo."
    reponse: faux
    explication: "D'autres méthodes existent, comme su ou doas."
    phrase: "Croire que sudo est la seule voie : become_method permet de changer."
  - affirmation: "Par défaut, become utilise sudo."
    reponse: vrai
    explication: "Et l'utilisateur visé par défaut est root."
    phrase: "become: true passe par sudo vers root."
---

## Définition

**sudo** exécute une commande avec les droits d'un **autre utilisateur**, root par défaut, et en garde une trace. Ansible l'emploie via `become`.

## Analogie

Emprunter la clé du chef pour une seule porte, en signant le registre.

## En pratique

```bash
sudo systemctl restart nginx
ansible-playbook site.yml --become --ask-become-pass
```

## Pièges courants

- Croire que sudo est la seule voie : become_method permet de changer.
- Oublier `--ask-become-pass` quand un mot de passe est exigé.

## À retenir

- become: true passe par sudo vers root.
- `become` s'en sert.
