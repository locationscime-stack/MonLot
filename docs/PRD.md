# PRD — MonLot (application locataires)

Version 1.0 — 21 décembre 2026. Déploiement web public, design identique à SCI-App (docs/DESIGN.md). Repo dédié, séparé de l'app bailleur : aucune donnée financière ne transite ni n'est stockée ici.

## 1. Objectif

Offrir aux locataires des SCI Meyer un accès web simple pour déclarer un sinistre ou une demande d'intervention, suivre son traitement en temps réel, et consulter l'historique des interventions de leur logement.

## 2. Utilisateurs

Les 12 locataires (10 logements + 2 garages). Accès par référence de lot + code locataire. Aucune inscription, aucun mot de passe à gérer.

## 3. Table de référence des lots (cœur du système)

Une table lie le **code appartement** aux **informations du logement et du locataire**. Elle sert à valider l'accès, identifier automatiquement le demandeur et générer/gérer les demandes d'intervention :

| Champ | Usage |
|---|---|
| code (ex. MR144) | identifiant du lot, clé d'accès |
| adresse, type, surface | qualification du logement dans le ticket |
| locataire(s) | identification du demandeur dans le ticket |
| code d'accès locataire | validation (1 code par lot, jamais réutilisable entre lots) |
| gestionnaire (direct / Laforêt) | routage du ticket |

Cette table est versionnée côté serveur (API), alimentée depuis l'app bailleur (table Biens), jamais modifiable depuis l'app locataire. En v1 (statique) elle est embarquée de façon anonymisée.

## 4. Fonctionnalités v1

1. **Accès** : code lot + code locataire ; session par lot ; aucune donnée financière visible.
2. **Nouvelle demande d'intervention** : catégorie (plomberie, chauffage, électricité, porte/serrurerie, électroménager, autre), urgence (3 niveaux), description, photos (capture mobile ou upload, 4 max).
3. **Ticket email** : envoi structuré à la gestion (réf. lot, locataire, catégorie, urgence, description, horodatage) ; en v1 via mailto, en v2 par l'API qui analyse la demande et les photos, sélectionne le fournisseur et prépare la démarche.
4. **Suivi des interventions en cours** : statuts (reçu, en cours, planifié, intervenant désigné, résolu), fournisseur, date prévue, commentaires.
5. **Historique des interventions passées** du lot, consultable par le locataire.

## 5. Sécurité

- Aucune donnée financière (ni loyers, ni IBAN, ni références de garanties) dans cette app.
- HTTPS obligatoire, rate limiting sur l'accès, validation stricte des uploads (MIME, taille max, 4 photos).
- Code d'accès scoping par lot ; rotation possible depuis l'app bailleur.
- Transit post-quantique : TLS hybride X25519 + ML-KEM-768 dès que l'hébergeur le propose.

## 6. Critères d'acceptation

- Un locataire déclare un sinistre avec photos en moins de 2 minutes.
- Le ticket email contient toutes les informations de la table de référence sans saisie manuelle.
- Le suivi affiche le statut exact de chaque intervention, passé et présent.
- Aucun lot ne peut consulter les interventions d'un autre lot.

## 7. Prochaines étapes

1. v1 statique (ce dépôt) : accès, déclaration, mailto, suivi mock.
2. Connexion à l'API SCI (tickets, photos, statuts temps réel).
3. Notifications email/SMS au changement de statut.
