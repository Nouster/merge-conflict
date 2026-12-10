---
mot: ANTIVIRUS
titre: Antivirus
niveau: 1
voir_aussi: [MALWARE, MISEAJOUR, PAREFEU]
docs:
  - titre: Cybermalveillance.gouv.fr – Bonnes pratiques
    url: https://www.cybermalveillance.gouv.fr/bonnes-pratiques
defis:
  - affirmation: "Un antivirus arrête tous les logiciels malveillants."
    reponse: faux
    explication: "Les nouveaux lui échappent parfois."
    phrase: "Un antivirus ne bloque pas tout : c'est une couche parmi d'autres."
  - affirmation: "Un antivirus doit être à jour pour reconnaître les menaces récentes."
    reponse: vrai
    explication: "Sa base change chaque jour."
    phrase: "Il doit être à jour pour reconnaître les menaces récentes."
---

## Définition

Un **antivirus** repère et bloque les **logiciels malveillants** : par leur signature (une empreinte connue) et par leur **comportement** (chiffrer des centaines de fichiers d'un coup). Il doit être **à jour** et reste une protection parmi d'autres.

## Analogie

Un vigile qui connaît les visages des voleurs fichés et repère aussi les comportements louches.

## En pratique

```bash
# Analyser un dossier avec ClamAV après avoir mis à jour ses signatures
sudo freshclam
clamscan -r ~/Téléchargements
```

## Pièges courants

- Croire qu'un antivirus dispense de mettre à jour le système.
- Installer deux antivirus en même temps : ils se gênent.

## À retenir

- Un antivirus ne bloque pas tout : c'est une couche parmi d'autres.
- Il doit être à jour pour reconnaître les menaces récentes.
