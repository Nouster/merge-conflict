---
mot: JINJA
titre: Jinja
niveau: 2
voir_aussi: [ROLE, FACTS, BOUCLE]
docs:
  - titre: Documentation d'Ansible – Les modèles Jinja2
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_templating.html
defis:
  - affirmation: "Les fichiers modèles se déploient avec le module `copy`."
    reponse: faux
    explication: "`copy` envoie le fichier tel quel ; c'est `template` qui remplace les `{{ }}`."
    phrase: "Fichiers `.j2` avec le module `template`."
  - affirmation: "Une valeur YAML qui commence par `{{` doit être entre guillemets."
    reponse: vrai
    explication: "Sinon YAML la lit comme un dictionnaire et échoue."
    phrase: "Oublier les guillemets autour d'une valeur qui commence par `{{` : YAML la prend pour un dictionnaire."
---

## Définition

**Jinja** est le moteur de modèles d'Ansible : tout ce qui est entre `{{ … }}` est remplacé par la valeur d'une variable à l'exécution. Le module **`template`** s'en sert pour générer des fichiers de configuration différents selon la machine.

## Analogie

Une lettre type avec des champs « Cher {{ nom }} » : même modèle, une lettre personnalisée par destinataire.

## En pratique

```yaml
- name: Écrire la configuration
  ansible.builtin.template:
    src: app.conf.j2   # contient : port = {{ app_port }}
    dest: /etc/app.conf
```

## Pièges courants

- Oublier les guillemets autour d'une valeur qui commence par `{{` : YAML la prend pour un dictionnaire.
- Mettre `{{ }}` dans un `when:` : la condition est déjà une expression Jinja, sans accolades.

## À retenir

- `{{ variable }}` : remplacée à l'exécution.
- Fichiers `.j2` avec le module `template`.
- Entre guillemets si la valeur commence par `{{`.
