
# ACT08 - Registre de decisions

**Alumne:** Jesus Torrecillas

**Negoci:** El Jardinet

## Context

El Jardinet és una floristeria de barri que també
prepara rams per a casaments i altres esdeveniments.

El públic principal són els veïns i les parelles
que es casen.

L'acció principal de la pàgina és encarregar un ram.

He buscat un disseny proper, natural, càlid
i fàcil d'utilitzar.

## Registre de decisions

| Decisió | Alternativa descartada | Motiu de la tria | On s'aplica |
|---|---|---|---|
| Utilitzar el verd bosc com a accent principal | Utilitzar el blau | El verd està relacionat amb les plantes i la natura. | --color-accent |
| Utilitzar diferents variants del verd | Utilitzar diversos colors d'accent independents | Manté una identitat visual coherent sense fer la pàgina monòtona. | --color-accent-hover i --color-accent-suau |
| Utilitzar el verd salvia com a suport | Utilitzar el mateix fons a totes les seccions | Permet diferenciar les seccions de manera natural. | --color-suport |
| Utilitzar un fons beix càlid | Utilitzar un fons blanc pur | Prefereixo una aparença menys brillant i més acollidora. | --color-fons |
| Utilitzar un color crema a les targetes | Utilitzar blanc pur | Manté la coherència amb el fons general. | --color-superficie |
| Utilitzar un text crema als botons | Utilitzar blanc pur | Manté una aparença càlida i diferenciada del fons verd. | --color-text-boto |
| Utilitzar una escala tipogràfica amb raó 1,2 | Utilitzar una raó 1,5 | Permet una jerarquia progressiva sense diferències exagerades. | Tokens --text-* |
| Utilitzar Georgia als títols | Utilitzar la mateixa tipografia a tota la pàgina | Dona una aparença més artesanal i natural. | --font-serif i @layer base |
| Utilitzar system-ui als textos | Utilitzar Georgia a tots els textos | Facilita la lectura dels paràgrafs i els botons. | --font-sans |
| Mostrar primer la presentació, després el negoci, els rams, els casaments i finalment el contacte | Mostrar primer el contacte | Permet conèixer el negoci i els seus serveis abans de fer un encàrrec. | index.html |
| Utilitzar punts de tall de 768px i 1024px | Mantenir la mateixa distribució en totes les pantalles | Permet adaptar la pàgina a mòbils, tauletes i ordinadors. | --breakpoint-md i --breakpoint-lg |
| Limitar l'amplada del contingut a 1152px | Ocupar tota l'amplada de la pantalla | Facilita la lectura i manté el contingut centrat. | --container-contingut |
| Utilitzar dues columnes iguals a la secció sobre nosaltres | Utilitzar una sola columna sempre | Dona la mateixa importància al text i a la imatge. | md:grid-cols-2 |
| Utilitzar una proporció de 2:1 a la secció de casaments | Utilitzar dues columnes iguals | Dona més espai a la informació sobre els casaments. | md:grid-cols-3 i md:col-span-2 |
| Utilitzar Flexbox als passos de l'encàrrec | Utilitzar Grid | Permet distribuir els passos fàcilment en vertical o horitzontal. | flex-col i md:flex-row |
| Crear un component reutilitzable per als botons | Repetir totes les classes de Tailwind | Facilita modificar tots els botons i mantenir els mateixos estats. | @layer components i .boto |
| Crear un component per a les targetes | Crear una estructura diferent per a cada ram | Manté una distribució coherent dels productes. | @layer components i .targeta |
| Afegir una animació suau a les targetes | No utilitzar cap animació | Aporta dinamisme sense modificar la informació. | .targeta:hover |
| Crear etiquetes reutilitzables | Escriure totes les classes a cada etiqueta | Permet destacar informació breu amb un estil coherent. | @layer components i .etiqueta |
| Crear un component per als enllaços | Utilitzar estils diferents a cada menú | Manté la coherència dels enllaços i el seu estat hover. | @layer components i .enllac |
| Crear un contenidor reutilitzable | Repetir les amplades i els marges | Manté totes les seccions alineades. | @layer components i .contenidor |
| Crear un estil comú per a les imatges | Utilitzar altures diferents | Manté les fotografies de les targetes amb la mateixa altura. | @layer components i .foto-ram |
| Utilitzar cantonades arrodonides | Utilitzar cantonades rectes | Dona una aparença més propera i amable. | Tokens --radius-* |
| Utilitzar un fons verd molt fosc en mode fosc | Utilitzar un fons negre pur | Manté la identitat natural de la floristeria. | @layer base |
| Utilitzar superfícies verdes fosques i textos clars en mode fosc | Mantenir els colors del mode clar | Facilita la lectura i diferencia les superfícies. | Tokens redefinits a @media |
| Detectar automàticament el mode fosc | Utilitzar només el mode clar | Respecta les preferències del sistema de l'usuari. | prefers-color-scheme |
| Mostrar un contorn visible amb el teclat | Eliminar el contorn dels elements | Facilita la navegació amb la tecla Tab. | @layer base i focus-visible |
| Utilitzar imatges locals | Utilitzar enllaços externs | Evita dependre d'altres pàgines per mostrar les fotografies. | Carpeta imatges |

## Conclusió

He utilitzat Tailwind CSS 4 per crear una pàgina
responsive amb una identitat visual natural.

He escollit colors verds i neutres càlids per
transmetre proximitat i evitar una aparença
excessivament brillant.

He definit tokens i components reutilitzables
per facilitar el manteniment i els canvis
del disseny.

La guia d'estil utilitza els mateixos tokens
que la pàgina principal.
