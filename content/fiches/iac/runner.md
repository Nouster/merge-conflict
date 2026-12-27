---
mot: RUNNER
titre: "Ansible Runner"
niveau: 3
voir_aussi: [ANSIBLE, PLAYBOOK]
docs:
  - titre: "Documentation d'Ansible Runner"
    url: https://ansible.readthedocs.io/projects/runner/en/latest/
defis:
  - affirmation: "Ansible Runner remplace le langage des playbooks."
    reponse: faux
    explication: "Il exécute les playbooks habituels."
    phrase: "Le prendre pour un autre Ansible : il ne fait que le lancer."
  - affirmation: "Ansible Runner permet de suivre les événements d'une exécution."
    reponse: vrai
    explication: "Il les expose au programme appelant."
    phrase: "Statut et événements sont accessibles."
---

## Définition

**Ansible Runner** est une bibliothèque qui **lance Ansible depuis un autre programme** et renvoie un résultat structuré.

## Analogie

Une télécommande : la machine reste la même, mais on la pilote depuis son application.

## En pratique

```text
import ansible_runner

# lance un playbook depuis Python
r = ansible_runner.run(private_data_dir="demo", playbook="site.yml")
print(r.status, r.rc)
```

## Pièges courants

- Le prendre pour un autre Ansible : il ne fait que le lancer.
- Oublier que la commande `ansible-playbook` doit être disponible.

## À retenir

- Statut et événements sont accessibles.
- Résultat structuré.
