---
mot: KERBEROS
titre: "Kerberos"
niveau: 3
voir_aussi: [ANSIBLE, SSH]
docs:
  - titre: "Ansible – Kerberos avec WinRM"
    url: https://docs.ansible.com/ansible/latest/os_guide/windows_winrm_kerberos.html
defis:
  - affirmation: "Kerberos envoie le mot de passe à chaque serveur visité."
    reponse: faux
    explication: "Il présente des tickets temporaires."
    phrase: "Croire que le serveur reçoit le mot de passe : il reçoit un ticket."
  - affirmation: "Des horloges trop décalées font échouer Kerberos."
    reponse: vrai
    explication: "Les tickets sont datés."
    phrase: "Synchroniser l'heure."
---

## Définition

**Kerberos** est un protocole d'**authentification par tickets** : on prouve une fois son identité, puis des tickets temporaires ouvrent les services.

## Analogie

Un bracelet de festival : contrôlé à l'entrée, puis montré à chaque scène.

## En pratique

```bash
kinit admin@EXEMPLE.LOCAL # obtient un ticket
klist                     # affiche les tickets
ansible windows -m ansible.windows.win_ping
```

## Pièges courants

- Croire que le serveur reçoit le mot de passe : il reçoit un ticket.
- Oublier que le ticket expire.

## À retenir

- Synchroniser l'heure.
- Dépend de l'heure et du DNS.
