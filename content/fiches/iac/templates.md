---
mot: TEMPLATES
titre: Dossier templates
niveau: 2
voir_aussi: [JINJA, FILES, ROLE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.template
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/template_module.html
defis:
  - affirmation: "Un template est copié sans modification."
    reponse: faux
    explication: "Ses variables sont remplacées."
    phrase: "Mettre trop de logique dans le modèle : il devient illisible."
  - affirmation: "Un template peut contenir des conditions et des boucles Jinja."
    reponse: vrai
    explication: "Pas seulement des variables."
    phrase: "Il peut contenir conditions et boucles."
---

## Définition

Le dossier **templates** contient des fichiers `.j2` : des modèles **Jinja** remplis avec les variables de chaque machine avant d'être copiés. Un seul modèle produit une configuration adaptée à chaque serveur.

## Analogie

Une lettre type avec des trous : « Bonjour {{ prénom }} ».

## En pratique

```yaml
- name: Configurer nginx
  ansible.builtin.template:
    src: nginx.conf.j2
    dest: /etc/nginx/nginx.conf
    mode: '0644'
  notify: Redémarrer nginx
```

## Pièges courants

- Mettre trop de logique dans le modèle : il devient illisible.
- Oublier le handler : la nouvelle configuration n'est pas chargée.

## À retenir

- Un template est rempli avec les variables avant copie.
- Il peut contenir conditions et boucles.
