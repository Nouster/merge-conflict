---
mot: SECCOMP
titre: seccomp
niveau: 3
voir_aussi: [APPARMOR, SELINUX, CHROOT]
docs:
  - titre: Docker – Seccomp security profiles
    url: https://docs.docker.com/engine/security/seccomp/
defis:
  - affirmation: "Seccomp filtre les fichiers qu'un programme peut lire."
    reponse: faux
    explication: "Il filtre les appels système."
    phrase: "Seccomp filtre les appels système."
  - affirmation: "Docker applique un profil seccomp par défaut à chaque conteneur."
    reponse: vrai
    explication: "Il bloque des appels dangereux."
    phrase: "Docker applique un profil seccomp par défaut."
---

## Définition

**seccomp** (secure computing) est un filtre du noyau Linux sur les **appels système** qu'un processus a le droit de faire : `mount`, `reboot`, `ptrace`… Docker applique un profil par **défaut** qui en bloque une quarantaine. Un programme piraté ne peut plus demander au noyau ce qui ne lui est pas permis.

## Analogie

Un guichet qui n'accepte qu'une liste précise de demandes, et refuse toutes les autres.

## En pratique

```bash
# Ne jamais lancer un conteneur sans profil seccomp, sauf pour un test ponctuel
docker run --rm alpine sh -c 'grep Seccomp /proc/self/status'   # 2 = filtre actif
```

## Pièges courants

- Lancer des conteneurs avec `--security-opt seccomp=unconfined` en production.
- Confondre seccomp (appels système) et AppArmor (fichiers et capacités).

## À retenir

- Seccomp filtre les appels système.
- Docker applique un profil seccomp par défaut.
