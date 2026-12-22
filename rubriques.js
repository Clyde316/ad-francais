// AD Français : le site et ses rubriques. Pour ajouter une rubrique (grammaire, vocabulaire…) :
// 1. une ligne dans RUBRIQUES ; 2. ses pages dans PAGES. L'accueil, le sommaire et la recherche suivent tout seuls.
const SITE = 'AD Français';
// id : adresse (#temps), n : nom, d : description, c : couleur (ind bleu, con jaune, sub orange, imp vert, non gris)
const RUBRIQUES = [
 {id:'temps', n:'Les temps', c:'ind', d:"Les 21 temps du français, du plus utilisé au plus rare : emplois, formation, exceptions et exercices."},
 {id:'choisir', n:'Choisir le bon temps', c:'con', d:"Passé composé ou imparfait, phrases avec si, indicatif ou subjonctif."},
 {id:'verbe-etre', n:'Conjugueur', c:'imp', d:"Plus de 6 000 verbes à tous les temps, avec leur traduction anglaise."}
];
// Page d'une nouvelle rubrique. *mot* met en valeur, en/ru sont les aides masquées (facultatives) :
// {id:'articles', r:'grammaire', n:'Les articles', res:'Résumé.', en:'Summary.', ru:'Кратко.', s:[
//   {h:'Titre', p:['Paragraphe.'], ex:['Une phrase avec *mot*.'], tb:[['Colonne A','Colonne B'],[['a','b']]], tip:'Bon à savoir.', en:'…', ru:'…'}]}
const PAGES = [
];
