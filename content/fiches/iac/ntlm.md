---
mot: NTLM
titre: "NTLM"
niveau: 3
voir_aussi: [SSH]
docs:
  - titre: "Ansible – WinRM"
    url: https://docs.ansible.com/ansible/latest/os_guide/windows_winrm.html
defis:
  - affirmation: "NTLM est le protocole le plus récent et le plus sûr de Windows."
    reponse: faux
    explication: "Kerberos lui est préféré dans un domaine."
    phrase: "Le choisir par habitude dans un domaine : Kerberos est plus sûr."
  - affirmation: "Ansible peut s'authentifier en NTLM auprès d'une machine Windows via WinRM."
    reponse: vrai
    explication: "On règle `ansible_winrm_transport`."
    phrase: "NTLM : ancienne authentification Windows, encore utilisable avec WinRM."
---

## Définition

**NTLM** est l'**ancienne authentification de Windows**, à base de défi et de réponse. Ansible peut l'utiliser avec WinRM, notamment pour des comptes locaux.

## Analogie

Une vieille serrure encore en service : elle fonctionne, mais on lui préfère un modèle récent.

## En pratique

```ini
[windows:vars]
ansible_connection=winrm
ansible_winrm_transport=ntlm  # authentification NTLM
```

## Pièges courants

- Le choisir par habitude dans un domaine : Kerberos est plus sûr.
- Croire qu'il chiffre à lui seul tout le transport : vérifie le chiffrement WinRM ou HTTPS.

## À retenir

- NTLM : ancienne authentification Windows, encore utilisable avec WinRM.
- Kerberos est à préférer dans un domaine.
