---
mot: SMISHING
titre: Smishing
niveau: 1
voir_aussi: [HAMECONNAGE, VISHING, SIGNALER]
docs:
  - titre: Cybermalveillance.gouv.fr – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un SMS venant d'un numéro court est forcément officiel."
    reponse: faux
    explication: "Les numéros d'envoi se falsifient."
    phrase: "Le numéro d'envoi d'un SMS peut être falsifié."
  - affirmation: "Le smishing mène presque toujours à un faux site de paiement."
    reponse: vrai
    explication: "Pour voler la carte bancaire."
    phrase: "Le smishing mène presque toujours à un faux site de paiement."
---

## Définition

Le **smishing** est l'hameçonnage **par SMS** : « colis bloqué », « amende impayée », « carte Vitale expirée ». Le lien mène à un faux site qui demande un paiement ou des identifiants. Sur téléphone, l'adresse est plus difficile à lire, ce qui aide l'arnaque.

## Analogie

Un prospectus glissé sous la porte, imprimé aux couleurs de La Poste.

## En pratique

```bash
# Suivre les redirections d'un lien raccourci sans ouvrir la page
curl -sIL "https://bit.ly/exemple" | grep -i "^location:"
```

## Pièges courants

- Ouvrir le lien d'un SMS pour « voir de quoi il s'agit ».
- Croire qu'un SMS rangé dans la conversation habituelle d'un organisme vient de lui.

## À retenir

- Le numéro d'envoi d'un SMS peut être falsifié.
- Le smishing mène presque toujours à un faux site de paiement.
