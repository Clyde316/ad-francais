# Assemble index.html à partir de page.html, data.js, dico.js, conj.js, gloses.js, aide.js et rubriques.js
import pathlib
d = pathlib.Path(__file__).parent; r = lambda n: (d/n).read_text('utf8')
(d/'index.html').write_text(r('page.html').replace('/*DATA*/', r('data.js')).replace('/*DICO*/', r('dico.js')).replace('/*CONJ*/', r('conj.js')).replace('/*RUBRIQUES*/', r('rubriques.js')).replace('/*GLOSES*/', r('gloses.js')).replace('/*AIDE*/', r('aide.js')), 'utf8')
