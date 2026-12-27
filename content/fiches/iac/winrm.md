---
mot: WINRM
titre: WinRM
niveau: 2
voir_aussi: [BECOME, FACTS]
docs:
  - titre: Documentation d'Ansible – Windows et WinRM
    url: https://docs.ansible.com/ansible/latest/os_guide/windows_winrm.html
defis:
  - affirmation: "Ansible ne peut pas gérer une machine Windows."
    reponse: faux
    explication: "Il la pilote par WinRM, ou par SSH."
    phrase: "Croire qu'Ansible est réservé à Linux : il pilote Windows par WinRM."
  - affirmation: "WinRM permet d'exécuter des commandes à distance sur Windows."
    reponse: vrai
    explication: "C'est le service de gestion à distance de Windows."
    phrase: "WinRM : la gestion à distance de Windows."
---

## Définition

**WinRM** est le service de **gestion à distance de Windows**. Ansible et Packer peuvent l'utiliser pour piloter une machine Windows, là où ils emploieraient SSH sous Linux.

## Analogie

Une entrée de service réservée aux techniciens : il faut l'ouvrir et contrôler qui passe.

## En pratique

```yaml
# Variables d'un groupe de serveurs Windows
ansible_connection: winrm
ansible_port: 5986   # HTTPS
ansible_user: admin
```

## Pièges courants

- Croire qu'Ansible est réservé à Linux : il pilote Windows par WinRM.
- Envoyer des identifiants en HTTP sans chiffrement : préférer HTTPS.

## À retenir

- WinRM : la gestion à distance de Windows.
- Ports : 5985 en HTTP, 5986 en HTTPS.
