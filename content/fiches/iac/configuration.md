---
mot: CONFIGURATION
titre: Configuration
niveau: 1
voir_aussi: [PROVISIONING, ANSIBLE, SCRIPT]
docs:
  - titre: Documentation d'Ansible – Pour commencer
    url: https://docs.ansible.com/ansible/latest/getting_started/index.html
defis:
  - affirmation: "La configuration consiste à créer la machine."
    reponse: faux
    explication: "Cela, c'est le provisioning ; la configuration règle une machine qui existe."
    phrase: "Mettre une machine dans l'état voulu, une fois qu'elle existe."
  - affirmation: "Versionner la configuration permet de savoir qui a changé quoi."
    reponse: vrai
    explication: "Un historique Git le montre."
    phrase: "Ne pas versionner la configuration : impossible de savoir qui a changé quoi."
---

## Définition

La **configuration** règle une machine pour qu'elle serve à quelque chose : paquets installés, services démarrés, fichiers en place. La **gestion de configuration** (Ansible, Puppet, Chef) automatise ces réglages pour que chaque machine soit identique.

## Analogie

Régler l'atelier : les outils rangés, les machines allumées, le plan de travail prêt.

## En pratique

```yaml
- name: Un serveur web prêt à servir
  hosts: web
  become: true
  tasks:
    - name: nginx installé
      ansible.builtin.apt:
        name: nginx
        state: present
    - name: nginx démarré
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true
```

## Pièges courants

- Configurer à la main, serveur par serveur : chaque machine finit un peu différente.
- Ne pas versionner la configuration : impossible de savoir qui a changé quoi.

## À retenir

- Mettre une machine dans l'état voulu, une fois qu'elle existe.
- Automatisée, elle est identique partout.
