---
mot: LATEST
titre: "state: latest"
niveau: 1
voir_aussi: [PRESENT, ABSENT, APT]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.apt
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/apt_module.html
defis:
  - affirmation: "`state: latest` et `state: present` font la même chose."
    reponse: faux
    explication: "`present` se contente d'une version installée ; `latest` met à jour."
    phrase: "Le croire identique à `present` : il met aussi à jour."
  - affirmation: "`state: latest` peut changer une machine déjà installée."
    reponse: vrai
    explication: "Une nouvelle version publiée suffit."
    phrase: "Une nouvelle version publiée suffit à provoquer un changement."
---

## Définition

`state: latest` demande la **version la plus récente** d'un paquet : il l'installe ou le met à jour.

## Analogie

Garder une application en mise à jour automatique, plutôt que se contenter qu'elle soit installée.

## En pratique

```yaml
- name: nginx à jour
  ansible.builtin.apt:
    name: nginx
    state: latest  # met à jour si besoin
```

## Pièges courants

- Le croire identique à `present` : il met aussi à jour.
- L'utiliser partout en production : les versions changent sans que tu l'aies décidé.

## À retenir

- `latest` : la plus récente.
- Une nouvelle version publiée suffit à provoquer un changement.
