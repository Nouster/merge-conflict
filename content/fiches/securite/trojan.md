---
mot: TROJAN
titre: Cheval de Troie
niveau: 1
voir_aussi: [MALWARE, SPYWARE, ANTIVIRUS]
docs:
  - titre: Cybermalveillance.gouv.fr – Virus et logiciels malveillants
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un cheval de Troie se propage seul d'une machine à l'autre."
    reponse: faux
    explication: "C'est l'utilisateur qui l'installe."
    phrase: "C'est l'utilisateur qui installe un cheval de Troie, trompé par l'apparence."
  - affirmation: "Une version « gratuite » d'un logiciel payant cache souvent un cheval de Troie."
    reponse: vrai
    explication: "Le cadeau est l'appât."
    phrase: "Les versions « gratuites » de logiciels payants en cachent souvent."
---

## Définition

Un **cheval de Troie** (trojan) se présente comme un programme **utile** (jeu, utilitaire, logiciel « craqué ») mais cache une fonction **malveillante**, souvent un accès à distance. C'est l'**utilisateur** qui l'installe, trompé par l'apparence.

## Analogie

Le cheval de bois offert aux Troyens, avec des soldats cachés dedans.

## En pratique

```bash
# Télécharger depuis le site officiel et vérifier l'empreinte publiée
sha256sum -c logiciel.tar.gz.sha256
```

## Pièges courants

- Installer un logiciel payant « craqué » trouvé sur un forum.
- Accorder tous les droits à une appli parce qu'elle a l'air pratique.

## À retenir

- C'est l'utilisateur qui installe un cheval de Troie, trompé par l'apparence.
- Les versions « gratuites » de logiciels payants en cachent souvent.
