---
mot: MAC
titre: MAC (Mandatory Access Control)
niveau: 2
voir_aussi: [DAC, SELINUX, APPARMOR]
docs:
  - titre: NIST – SP 800-162 (ABAC et modèles d'accès)
    url: https://csrc.nist.gov/pubs/sp/800/162/upd2/final
defis:
  - affirmation: "Avec MAC, le propriétaire d'un fichier peut accorder l'accès à qui il veut."
    reponse: faux
    explication: "La politique est imposée par le système, pas par le propriétaire."
    phrase: "Ce choix libre du propriétaire relève de DAC."
  - affirmation: "MAC peut bloquer un processus qui tourne pourtant avec le compte root."
    reponse: vrai
    explication: "La politique s'applique aussi à lui."
    phrase: "MAC limite même root selon la politique définie."
---

## Définition

Le **contrôle d'accès obligatoire** (MAC) applique une politique **décidée par l'administration du système**, que les utilisateurs ne peuvent pas assouplir. Des étiquettes sur les sujets et les objets déterminent ce qui est permis.

## Analogie

Dans un bâtiment classifié, ton badge fixe les zones autorisées : tu ne peux pas inviter un collègue, même dans ton propre bureau.

## En pratique

```bash
ls -Z /var/www/html     # étiquettes SELinux des fichiers
getenforce              # Enforcing : la politique est appliquée
```

## Pièges courants

- Confondre avec le MAC cryptographique (code d'authentification de message).
- Désactiver SELinux au premier refus au lieu de corriger l'étiquette.

## À retenir

- Ce choix libre du propriétaire relève de DAC.
- MAC limite même root selon la politique définie.
- MAC : politique imposée ; DAC : choix du propriétaire.
- SELinux et AppArmor en sont des mises en œuvre.
