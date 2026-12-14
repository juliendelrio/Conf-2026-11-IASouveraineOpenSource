# Édition AIDD (AI-Driven Dev)

Vendredi 18 décembre 2026, en live à distance pour la communauté AIDD : 30 minutes, puis les questions (issue #33). Ce fichier ne contient que ce qui change par rapport au deck de `docs/contenu/` (syntaxe dans `docs/contenu/README.md`, « Les éditions »). Il reprend les coupes de l'édition DevFest, à tenir à la main : une édition ne s'appuie pas sur une autre. Par rapport au DevFest : Qwen4-35B-A3B dans la frise, les catégories et les licences ; les sept « Objectif, piège, leçon » retirés, « Ce qu'on retient » reste le seul récapitulatif, une ligne par clic ; « Le matériel par catégorie » à la place de « 5 questions avant d'acheter » ; « La veille paie » retirée ; « Un pilotage par équipe » de retour. Les démonstrations (passerelle, assistant de réunion) se font après, à la demande : pas de slide.

## title
signature : Julien Del Rio · Communauté AIDD

## promise

#### Coût fixe ou coût au token (édition AIDD)

pour ce public, qui consomme des API : en interne, un coût au token difficile à prévoir devient un coût fixe. Une fois l'investissement fait, il reste surtout l'électricité, et la consommation n'est plus comptée au token : la limite devient la capacité des cartes (slides « Le développement agentique » et « Le harness »)

## august
titre : Août 2026, le cap franchi ; décembre, un nouveau bond

### 31 juillet
texte : DeepSeek-V4-Flash-0731
détail : Sur 2 cartes, proche d'Opus 4.8

### 5 août
texte : Qwen3.8-27B
détail : Plus petit, niveau Haiku à Sonnet

### 13 août
texte : DeepSeek Harness
détail : Les outils suivent
décalé : oui

### 24 août
texte : Qwen3.8-Flash-Next
détail : Sur 2 cartes, lui aussi

### 4 décembre
texte : Qwen4-35B-A3B
détail : Bien plus petit, 1M de contexte
surligné : oui

#### Progression

frise : arrivée sur le 31 juillet ; clics 1 à 3 : le 5 août (Qwen3.8-27B), le 13 août (DeepSeek Harness, sur une branche orange qui se détache sous la ligne des modèles : c'est un outil), puis le 24 août ; clic 4 : le 4 décembre, Qwen4-35B-A3B ; clic 5 : le pied de slide

#### Décembre : Qwen4-35B-A3B

- Le nouveau bond : il code mieux que le Qwen3.8-27B, presque au niveau du Flash-Next, en prenant beaucoup moins de place que lui, avec 1M de contexte nativement, et il s'exécute très rapidement. Testé chez nous (appréciation de l'orateur ; chiffres chez nous : _à compléter_)
- Fiche Hugging Face relue le 14/12/2026 (https://hf.co/Qwen/Qwen4-35B-A3B) : licence Apache 2.0, contexte natif de 1 048 576 tokens, multimodal (texte, image, vidéo), 35B de paramètres dont 3B actifs, plus 20B d'embeddings de n-grammes et 2B pour la prédiction de plusieurs tokens. Poids : ~114 Go en BF16, ~60 Go en FP8. Date de sortie, le 4 décembre 2026 : d'après la presse (TechNode)
- Premier modèle ouvert de la série Qwen 4 ; Qwen4-Max, le haut de gamme, n'est proposé que par API

## chapter-glossary
- ==Poids==
- ==Open weights==
- ==Token==
- ==VRAM==
- ==Quantization==

#### Progression

aucun clic : les cinq mots apparaissent l'un après l'autre

#### À l'oral

« Avant d'entrer dans le vif du sujet, cinq mots qui vont revenir tout le long. »

## rounding
retirer : oui

## experts
retirer : oui

## categories

### 1. Petits modèles
texte : RAG, transcription, résumé, traduction
détail : Qwen3.6-35B, Mistral Small 3.2…
badges : {testé: Testé}

### 2. Milieu de gamme
texte : Un généraliste sur une seule carte
détail : Qwen3.8-27B, Qwen4-35B-A3B
badges : {testé: Testé}

### 3. Dev ready
texte : De vraies tâches de dev, et les tâches générales
détail : Qwen3.8-Flash-Next, DeepSeek-V4-Flash-0731
badges : {testé: Testé}
surligné : oui

### 4. Hors de portée
texte : Les plus gros modèles open weights
détail : DeepSeek V4-Pro, GLM-5.x, Mistral Large 4…
badges : {extrapolé: Non testé}

#### Décembre : Qwen4-35B-A3B

- Testé chez nous. En milieu de gamme par sa taille (~60 Go en FP8, ~114 Go en BF16, fiche Hugging Face relue le 14/12/2026), mais il code mieux que le Qwen3.8-27B, son voisin de catégorie, et presque au niveau du Flash-Next, la catégorie du dessus (appréciation de l'orateur)
- Deux « 35B » à l'écran : Qwen3.6-35B en catégorie 1, Qwen4-35B-A3B en catégorie 2. Tous deux n'activent que 3 milliards de paramètres par token ; le second porte en plus 20B d'embeddings de n-grammes, d'où sa taille

## out-of-reach
retirer : oui

## code-versions
retirer : oui

## license

### Qwen3.8-27B, Qwen4-35B
valeur : Apache 2.0
légende : Licence permissive

### DeepSeek-V4-Flash
valeur : MIT
légende : Licence permissive

### Qwen3.8-Flash-Next
surligné : oui
valeur : Licence maison
légende : « Qwen Community 1.0 »
- Usage interne libre
- Licence séparée pour servir des tiers

#### Progression

arrivée : la carte Qwen3.8-27B et Qwen4-35B (Apache 2.0) ; clic 1 : la carte DeepSeek-V4-Flash (MIT) ; clic 2 : la carte Qwen3.8-Flash-Next (licence maison) ; clic 3 : « on lit la licence… »

#### À l'oral

point très important. Qwen était sous Apache 2.0 pour les 3.5 et 3.6, et encore pour le 3.8-27B ; Flash-Next passe à une licence maison. La licence séparée vise le Model as a Service et les assistants de code, quelle que soit la taille de l'entreprise. Pour une plateforme interne, ça semble passer ; pour un hébergeur ou un éditeur d'assistant de code, beaucoup moins. Le Model as a Service, c'est un modèle consommé par API chez un hébergeur, facturé au token, sans gérer le matériel. Préciser que ce n'est pas un avis juridique : la licence vise aussi les réponses du modèle mises à disposition de tiers, et ne définit pas « tiers ». Les deux modèles d'août sont de même niveau, mais l'un est sous MIT, l'autre sous licence maison. Flash-Next était un aperçu de l'architecture Qwen 4, et la question était : restera-t-elle sous Apache 2.0 ? Réponse en décembre : oui pour le premier modèle ouvert, Qwen4-35B-A3B. Qwen4-Max, le haut de gamme, n'a pas de poids publiés : il n'est proposé que par API

#### Qwen 4 (édition AIDD)

- Remplace la dernière ligne des compléments (« Qwen 4 au 02/11/2026 : ni poids, ni fiche, ni licence publiés ») : Qwen4-35B-A3B est sous Apache 2.0, d'après sa fiche Hugging Face relue le 14/12/2026 (https://hf.co/Qwen/Qwen4-35B-A3B), comme sa version FP8
- La licence des prochains modèles ouverts de la série n'est pas connue : la fiche annonce seulement que la série ouverte « arrive »

## models-trio
retirer : oui

## rent-first
titre : Louer, ou acheter un poste IA
clics : 3, 5, 7
pied : En bleu et gris, la location au mois, hors taxes (OVH, Scaleway, octobre 2026). En orange, l'achat, TTC (novembre 2026) : mémoire unifiée, mais plus lents que les GPU de datacenter

| Machine | Mémoire | Prix | | Achat |
|---|---|---|---|---|
| 1 × L4 | 24 Go | 500 – 600 € | {testé: Testé} | |
| 1 × L40S | 48 Go | 1 000 – 1 100 € | {testé: Testé} | |
| 4 × L40S | 192 Go | 4 000 – 4 300 € | {extrapolé: Catalogue} | |
| 8 × H200 | 8 × 141 Go | ~30 700 € | {extrapolé: Catalogue} | |
| DGX Spark | 128 Go | 6 000 – 7 500 € | {extrapolé: Catalogue} | oui |
| Mac Studio | 36 – 512 Go | 3 000 – 25 000 € | {testé: Testé} | oui |

#### Progression

arrivée : les barres de la L4 et de la L40S (pleines : testées) s'enchaînent ; clic 1 : 4 × L40S et 8 × H200 (en pointillé : catalogue), la dernière barre sort de l'échelle ; clic 2 : les deux postes IA, en orange, avec leur prix à l'achat ; clic 3 : le pied de slide

#### Compléments

- Les prix en orange sont des prix d'achat, une fois, alors que les autres sont des loyers mensuels : le dire à l'oral
- DGX Spark 128 Go, prix publics TTC relevés sur le web le 19/11/2026 : environ 6 100 € chez un revendeur (PNY, fin septembre 2026), 7 490 € sur la boutique NVIDIA France (mi-octobre 2026) ; fourchette européenne de 5 500 à 7 000 € HT selon un revendeur. Le prix a nettement monté depuis le lancement (pénurie de mémoire) ; une version 64 Go existe autour de 5 000 €
- Mac Studio, la fourchette de la slide va de l'entrée de gamme à la plus grande mémoire : M5 Max 36 Go (512 Go de stockage) à 2 999 € TTC, il n'existe pas de configuration 32 Go ; M5 Ultra 96 Go à partir de 6 599 € ; M5 Ultra 512 Go à partir de 25 079 € TTC avec 1 To de stockage, jusqu'à 33 329 € avec 16 To (option disponible depuis le 28/10/2026, selon la presse spécialisée). La barre a la longueur des 512 Go
- À revérifier avant toute citation précise : ces prix viennent de sites d'actualité et de revendeurs, pas des pages officielles

#### À l'oral

on a commencé par louer des L4 et des L40S chez des hébergeurs français, donc déjà dans l'esprit souverain. Excellente façon de tester toute la stack (moteur, plateforme, interface) malgré les limites de ces cartes, sans immobiliser de budget. L'autre porte d'entrée, c'est le poste IA qu'on achète : DGX Spark ou Mac Studio. CPU et GPU y partagent la même mémoire, donc beaucoup de place pour le modèle, mais c'est plus lent que des GPU de datacenter : pour l'interne et les labs, pas pour une offre aux clients. Testé sur Mac Studio : ça marche, mais l'écosystème NVIDIA reste le plus simple à exploiter. La slide « deux approches » est retirée dans cette édition ; les budgets par catégorie arrivent à la slide suivante

## five-questions
retirer : oui

## moe
retirer : oui

## hardware-by-category

#### Qwen4-35B-A3B (édition AIDD)

- Où il se loge, d'après la taille de ses poids (~60 Go en FP8, fiche Hugging Face relue le 14/12/2026) : sur une seule RTX PRO 6000 (96 Go) ou une H100 (80 Go), pas sur une L40S (48 Go) en FP8. C'est un calcul sur les tailles, KV cache non compté ; la configuration chez nous : _à compléter_
- La slide « 5 questions avant d'acheter » est retirée dans cette édition : si le KV cache vient dans la discussion, c'est la mémoire que prend la conversation en cours, en plus des poids

## two-approaches
retirer : oui

## hardware-trio
retirer : oui

## our-engines

#### La veille paie (slide retirée dans cette édition)

à dire ici en une phrase : une simple mise à jour peut apporter un gain notable, sans changer de matériel. Deux exemples chez nous : Qwen3.8-Flash-Next passé de 180 à 200 tok/s (+11 %) juste en passant à vLLM 0.30.0 ; Qwen3.8-27B en NVFP4, publié par NVIDIA, ~22 Go au lieu de ~31 pour des scores très proches (ceux de NVIDIA, pas remesurés)

## engine-watch
retirer : oui

## engines-trio
retirer : oui

## tokens

#### Régler le service sur l'usage réel (histoires du bilan retiré dans cette édition)

deux histoires vécues, 20 secondes chacune, à placer ici ou aux questions. Réserver 95 % de la VRAM faisait planter le moteur sur un long prompt : retour à 90 %. Et 116 requêtes restaient suspendues faute de mémoire : après analyse des longueurs de prompts réels, on a ramené le contexte de 262k à 196k tokens et limité le nombre de conversations simultanées ; on est passé à 0

## teams

#### Les alias (édition AIDD)

le moment fort pour ce public : les applications appellent un alias stable, et c'est LiteLLM qui l'associe au modèle déployé. On remplace le modèle derrière l'alias sans reconfigurer les applications qui le consomment (repris à la slide d'architecture, en conclusion). La démonstration de la passerelle se fait après la présentation, à la demande

## editions
retirer : oui

## platform-trio
retirer : oui

## chat-trio
retirer : oui

## harness
pied : Nous en proposons deux, open source : OpenCode et DeepSeek Harness. Chacun a ses limites

#### Progression

arrivée : ce qu'est le harness ; clics 1 à 4 : il pousse le modèle, plus d'itérations, la capacité, l'électricité ; clic 5 : le pied, nos deux harness

#### À l'oral

le harness compte autant que le modèle. En auto-hébergé, on n'est plus limité à compter les tokens dont on a besoin : la limite devient la capacité des cartes. Les slides ne chiffrent que l'écriture, mais pour un agent, c'est la lecture du prompt qui compte le plus : 1 300 à 2 000 tok/s chez nous en usage courant. Au pied de slide, nos deux harness, tous deux sous licence MIT (la slide « Deux harness open source » est retirée dans cette édition) : OpenCode gère encore mal l'arrivée en limite de contexte ; DeepSeek Harness, sorti en août 2026, est jeune et tout en web, mais avec de très belles promesses. En proposer deux permet de s'adapter aux limites de chacun

## two-harnesses
retirer : oui

## vision
retirer : oui

## dev-trio
retirer : oui

## integrations

#### Démonstration (édition AIDD)

l'assistant de compte rendu de réunion peut être montré après la présentation, à la demande des participants ; rester générique à l'écran, sans nom ni donnée de l'entreprise

## integrations-trio
retirer : oui

## lessons
clics : tous

#### Progression

arrivée : la leçon des modèles ; clics 1 à 6 : une leçon par clic (matériel, moteurs, plateforme, chat, développeurs, intégrations)

#### À l'oral

le seul récapitulatif de cette édition, les sept « Objectif, piège, leçon » étant retirés : une leçon par clic, avec son piège en une phrase

#### Les pièges (bilans retirés dans cette édition)

- Modèles : le rythme des sorties, déployer pour les utilisateurs tout en testant les nouveaux, c'est exigeant et chronophage
- Matériel : obtenir de petits volumes de cartes est compliqué ; un fournisseur nous a aidés avec son offre « try and buy »
- Moteurs : l'inférence, c'est très technique ; se plonger dans la documentation devient utile pour tirer le meilleur de nos cartes
- Plateforme : partir en direct sur les moteurs, ou sur une passerelle maison
- Chat : partir sur le candidat naturel, Open WebUI, trop complexe pour des utilisateurs standards
- Développeurs : la capacité des modèles, on garde Claude pour les profils architecte et lead
- Intégrations : penser que l'IA est magique ; en souverain, ça demande de la veille et de l'adaptation

## thanks
signature : Julien Del Rio · Communauté AIDD
qr : juliendelrio.github.io/Conf-2026-11-IASouveraineOpenSource/?edition=aidd

#### À l'oral

place aux questions, le temps gagné sur la présentation est pour elles. Le dépôt (« Le code ») contient toute la documentation pour approfondir ce qui n'a pas été couvert : notes de chaque slide, storyline et son annexe. Démonstrations à la demande : la passerelle, l'assistant de compte rendu de réunion
