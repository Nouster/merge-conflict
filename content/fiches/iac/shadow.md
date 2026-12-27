---
mot: SHADOW
titre: "/etc/shadow"
niveau: 1
voir_aussi: [HASH, PASSWORD, BECOME]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.user
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/user_module.html
defis:
  - affirmation: "`/etc/shadow` contient les mots de passe en clair."
    reponse: faux
    explication: "Il contient des empreintes."
    phrase: "Croire les mots de passe en clair : ce sont des empreintes."
  - affirmation: "Un utilisateur ordinaire ne peut pas lire `/etc/shadow`."
    reponse: vrai
    explication: "Il faut des droits élevés."
    phrase: "Lecture réservée aux droits élevés."
---

## Définition

**`/etc/shadow`** contient les **mots de passe hachés** des comptes Linux, lisibles seulement avec des droits élevés.

## Analogie

Le registre des serrures, gardé sous clé, à part de l'annuaire des habitants affiché dans l'entrée.

## En pratique

```yaml
- name: créer ada
  ansible.builtin.user:
    name: ada
    password: "{{ secret | password_hash('sha512') }}"  # empreinte
```

## Pièges courants

- Croire les mots de passe en clair : ce sont des empreintes.
- Passer un mot de passe en clair au module `user` : il attend une empreinte.

## À retenir

- Des empreintes, pas du clair.
- Lecture réservée aux droits élevés.
