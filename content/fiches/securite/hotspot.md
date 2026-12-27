---
mot: HOTSPOT
titre: "Point d'accès Wi-Fi"
niveau: 1
voir_aussi: [WIFI, VPN, HTTP]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un Wi-Fi qui porte le nom de la gare appartient forcément à la gare."
    reponse: faux
    explication: "N'importe qui peut choisir le nom de son réseau."
    phrase: "Un hotspot public n'est pas un réseau de confiance."
  - affirmation: "Un VPN ou le partage de connexion du téléphone réduit les risques en déplacement."
    reponse: vrai
    explication: "Le trafic n'est plus exposé aux voisins du réseau public."
    phrase: "Sur un réseau public, on privilégie HTTPS, un VPN ou sa connexion mobile."
---

## Définition

Un **hotspot** est un **point d'accès sans fil** qui donne Internet à d'autres appareils : borne publique ou partage de connexion d'un téléphone. Sur un réseau public, on ne sait pas qui d'autre écoute.

## Analogie

Une table commune dans un café : pratique, mais les voisins peuvent entendre.

## En pratique

```bash
# Sous Linux : voir les réseaux et leur protection avant de se connecter
nmcli -f SSID,SECURITY device wifi list   # une colonne vide = réseau ouvert
```

## Pièges courants

- Croire qu'un réseau portant le nom du lieu est forcément le bon.
- Laisser la connexion automatique aux réseaux ouverts activée.

## À retenir

- Un hotspot public n'est pas un réseau de confiance.
- Sur un réseau public, on privilégie HTTPS, un VPN ou sa connexion mobile.
