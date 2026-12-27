---
mot: HARDENING
titre: "Hardening (durcissement)"
niveau: 3
voir_aussi: [SURFACE, SELINUX, SECCOMP]
docs:
  - titre: "NIST SP 800-123 – Server Security"
    url: https://csrc.nist.gov/pubs/sp/800/123/final
defis:
  - affirmation: "Les réglages par défaut sont toujours les plus sûrs."
    reponse: faux
    explication: "Ils privilégient souvent la facilité."
    phrase: "Il faut durcir la configuration par défaut."
  - affirmation: "Désactiver un service inutile réduit la surface d'attaque."
    reponse: vrai
    explication: "Ce qui n'existe pas ne s'attaque pas."
    phrase: "Durcir, c'est retirer et restreindre."
---

## Définition

Le **hardening** consiste à **réduire la surface d'attaque** d'un système : retirer l'inutile, fermer les ports, restreindre les droits, remplacer les réglages par défaut.

## Analogie

Avant de partir : fermer les fenêtres, verrouiller les portes et retirer l'échelle du jardin.

## En pratique

```bash
systemctl disable --now telnet.socket        # service inutile
sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
ss -tlnp                                     # vérifier les ports ouverts
```

## Pièges courants

- Durcir une fois sans vérifier la dérive.
- Appliquer des réglages sans les tester.

## À retenir

- Il faut durcir la configuration par défaut.
- Durcir, c'est retirer et restreindre.
- Retirer, fermer, restreindre.
