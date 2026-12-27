---
mot: FORENSICS
titre: "Forensics (analyse post-incident)"
niveau: 3
voir_aussi: [EVIDENCE, SEAL, LOGS, IOC]
docs:
  - titre: "NIST SP 800-86 – Forensic Techniques"
    url: https://csrc.nist.gov/pubs/sp/800/86/final
defis:
  - affirmation: "On analyse directement le disque d'origine en le modifiant."
    reponse: faux
    explication: "On travaille sur une copie vérifiée."
    phrase: "La forensique préserve l'original."
  - affirmation: "La mémoire vive contient des indices qui disparaissent à l'arrêt."
    reponse: vrai
    explication: "On la capture avant d'éteindre."
    phrase: "La mémoire vive se collecte en premier."
---

## Définition

La **forensics** (forensique) est l'**enquête technique après une attaque** : collecter, préserver et analyser les traces pour comprendre **ce qui s'est passé**, sans altérer les preuves.

## Analogie

La police scientifique : on photographie et on scelle avant de toucher.

## En pratique

```bash
dd if=/dev/sdb of=disque.img bs=4M conv=noerror,sync   # copie bit à bit
sha256sum disque.img > disque.img.sha256               # empreinte
```

## Pièges courants

- Réinstaller la machine avant d'avoir collecté.
- Ne pas noter qui a manipulé les preuves.

## À retenir

- La forensique préserve l'original.
- La mémoire vive se collecte en premier.
- Copier, sceller, analyser la copie.
