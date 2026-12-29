---
mot: EBPF
titre: eBPF
niveau: 1
voir_aussi: []
docs:
- titre: Documentation eBPF
  url: https://ebpf.io/what-is-ebpf/
defis:
- affirmation: eBPF observe le système sans modifier les applications.
  reponse: vrai
  explication: Le code s'exécute dans le noyau.
  phrase: Le code s'exécute dans le noyau
- affirmation: eBPF exige de recompiler le noyau Linux.
  reponse: faux
  explication: Le programme est chargé à chaud.
  phrase: 'Croire qu''il faut recompiler le noyau : le programme est chargé à chaud.'
---

## Définition

eBPF permet d'**exécuter de petits programmes vérifiés dans le noyau Linux**. On observe ou filtre le système sans modifier le noyau ni les applications.

## Analogie

Des capteurs posés dans les murs sans démolir la maison.

## En pratique

```bash
# compter les appels execve (root requis)
bpftrace -e 'tracepoint:syscalls:sys_enter_execve
  { @[comm] = count(); }'
```

## Pièges courants

- Croire qu'il faut recompiler le noyau : le programme est chargé à chaud.
- Penser que tout code est accepté : le vérificateur rejette ce qui n'est pas sûr.

## À retenir

- Le code s'exécute dans le noyau
- Un vérificateur le contrôle au chargement
